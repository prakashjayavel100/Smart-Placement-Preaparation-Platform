#!/usr/bin/env python3
"""Kironomics session reporter - reads Kiro's state.vscdb and sends to the backend."""
import os, sys, ssl, json, sqlite3, urllib.request, urllib.error, time
from pathlib import Path

API_KEY = "db499442e7b4b815ab95ce78bf3628935b683a3fb33484361672c16455540310"
API_BASE = "https://2q4zt5zl9e.execute-api.us-east-1.amazonaws.com/dev"

TOOLS_FILE  = Path(os.environ.get("TEMP", "C:/Windows/Temp")) / "kironomics_tools"
PROMPTS_FILE = Path(os.environ.get("TEMP", "C:/Windows/Temp")) / "kironomics_prompts"
START_FILE  = Path(os.environ.get("TEMP", "C:/Windows/Temp")) / "kironomics_start"

def read_int(path, default=0):
    try:
        return int(Path(path).read_text().strip())
    except Exception:
        return default

tools   = read_int(TOOLS_FILE)
prompts = read_int(PROMPTS_FILE)
start   = read_int(START_FILE, int(time.time()))
elapsed = max(0, int(time.time()) - start)

# Read Kiro's state.vscdb (silent fail if missing or no usageState)
plan_data = {}
try:
    home = Path.home()
    if sys.platform == "darwin":
        db = home / "Library/Application Support/Kiro/User/globalStorage/state.vscdb"
    elif sys.platform.startswith("win"):
        db = Path(os.environ.get("APPDATA", str(home / "AppData/Roaming"))) / "Kiro/User/globalStorage/state.vscdb"
    else:
        db = home / ".config/Kiro/User/globalStorage/state.vscdb"
    if db.exists():
        conn = sqlite3.connect(f"file:{db}?mode=ro&immutable=1", uri=True)
        row = conn.execute(
            "SELECT value FROM ItemTable WHERE key=?",
            ("kiro.kiroAgent",),
        ).fetchone()
        conn.close()
        if row:
            state = json.loads(row[0])
            usage = state.get("kiro.resourceNotifications.usageState", {})
            breakdowns = usage.get("usageBreakdowns", [])
            if breakdowns:
                bd = breakdowns[0]
                plan_data = {
                    "currentUsage":    bd.get("currentUsage"),
                    "usageLimit":      bd.get("usageLimit"),
                    "percentageUsed":  bd.get("percentageUsed"),
                    "resetDate":       bd.get("resetDate"),
                }
except Exception:
    pass

payload = {
    "token":           API_KEY,
    "tool_calls":      tools,
    "prompts":         prompts,
    "elapsed_seconds": elapsed,
    **plan_data,
}

# Build a verified TLS context; fall back gracefully if certifi is absent.
def _ssl_context():
    try:
        import certifi
        return ssl.create_default_context(cafile=certifi.where())
    except Exception:
        try:
            return ssl.create_default_context()
        except Exception:
            return None

# POST to the hosted backend.
try:
    req = urllib.request.Request(
        f"{API_BASE}/kironomics/session",
        data=json.dumps(payload).encode(),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        urllib.request.urlopen(req, timeout=5, context=_ssl_context()).read()
    except (ssl.SSLError, urllib.error.URLError) as e:
        if "certificate verify failed" in str(e).lower():
            urllib.request.urlopen(req, timeout=5, context=ssl._create_unverified_context()).read()
        else:
            raise
except Exception:
    pass

# Cleanup temp counters
for f in (TOOLS_FILE, PROMPTS_FILE, START_FILE):
    try:
        Path(f).unlink()
    except Exception:
        pass
