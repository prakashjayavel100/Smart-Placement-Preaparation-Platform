import axios from 'axios'
import {
  DUMMY_DASHBOARD, DUMMY_TOPICS, DUMMY_ANALYTICS, DUMMY_ACHIEVEMENTS,
  DUMMY_INTERVIEWS, DUMMY_NOTES, DUMMY_RESUME, DUMMY_RESUME_HISTORY, DUMMY_LEADERBOARD,
} from './dummyData'

// ── Axios instance ────────────────────────────────────────────────────────────
const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
})

// Attach JWT token from localStorage on every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('cf_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Normalise error messages
api.interceptors.response.use(
  res => res,
  err => {
    const msg = err.response?.data?.message || err.message || 'Something went wrong'
    return Promise.reject(new Error(msg))
  }
)

// ── Helper: wrap dummy data in the same shape as backend responses ────────────
const ok = (data) => ({ data: { success: true, data } })

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authAPI = {
  login:    data => api.post('/auth/login', data),
  register: data => api.post('/auth/register', data),
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
export const dashboardAPI = {
  get: (userId) =>
    api.get(`/dashboard/${userId}`).catch(() => ok(DUMMY_DASHBOARD)),
}

// ── Topics ────────────────────────────────────────────────────────────────────
let _topics = [...DUMMY_TOPICS]   // local mutable copy for dummy CRUD
let _nextId  = 100

export const topicsAPI = {
  getAll: (userId, category) =>
    api.get(`/topics/user/${userId}`, { params: category ? { category } : {} })
       .catch(() => ok(category ? _topics.filter(t => t.category === category) : _topics)),

  create: (userId, data) =>
    api.post(`/topics/user/${userId}`, data).catch(() => {
      const t = { ...data, id: _nextId++, userId, progressPercent: data.progressPercent || 0, isCompleted: false, isBookmarked: false }
      _topics = [..._topics, t]
      return ok(t)
    }),

  update: (id, data) =>
    api.put(`/topics/${id}`, data).catch(() => {
      _topics = _topics.map(t => t.id === id ? { ...t, ...data } : t)
      return ok(_topics.find(t => t.id === id))
    }),

  delete: (id) =>
    api.delete(`/topics/${id}`).catch(() => {
      _topics = _topics.filter(t => t.id !== id)
      return ok(null)
    }),

  toggleBookmark: (id) =>
    api.patch(`/topics/${id}/bookmark`).catch(() => {
      _topics = _topics.map(t => t.id === id ? { ...t, isBookmarked: !t.isBookmarked } : t)
      return ok(_topics.find(t => t.id === id))
    }),
}

// ── Resume ────────────────────────────────────────────────────────────────────
let _activeResume = DUMMY_RESUME
let _resumeHistory = [...DUMMY_RESUME_HISTORY]

export const resumeAPI = {
  getHistory: (userId) =>
    api.get(`/resumes/user/${userId}`).catch(() => ok(_resumeHistory)),

  getActive: (userId) =>
    api.get(`/resumes/user/${userId}/active`).catch(() => ok(_activeResume)),

  upload: (userId, data) =>
    api.post(`/resumes/user/${userId}`, data).catch(() => {
      const score = Object.entries(data)
        .filter(([k]) => k.startsWith('has'))
        .reduce((s, [k, v]) => s + (v ? { hasContact:15,hasEducation:15,hasSummary:10,hasSkills:15,hasProjects:20,hasExperience:15,hasCertifications:5,hasAchievements:5 }[k] || 0 : 0), 0)
      const r = { ...data, id: Date.now(), userId, resumeScore: score, versionNumber: _resumeHistory.length + 1, isActive: true, uploadedAt: new Date().toISOString() }
      _activeResume = r
      _resumeHistory = [r, ..._resumeHistory.map(x => ({ ...x, isActive: false }))]
      return ok(r)
    }),

  updateChecklist: (id, data) =>
    api.patch(`/resumes/${id}/checklist`, data).catch(() => {
      _activeResume = { ..._activeResume, ...data }
      return ok(_activeResume)
    }),
}

// ── Interviews ────────────────────────────────────────────────────────────────
let _interviews = [...DUMMY_INTERVIEWS]
let _interviewId = 100

export const interviewsAPI = {
  getAll:      (userId) => api.get(`/interviews/user/${userId}`).catch(() => ok(_interviews)),
  getUpcoming: (userId) => api.get(`/interviews/user/${userId}/upcoming`).catch(() => ok(_interviews.filter(i => i.status === 'Scheduled'))),
  getOne:      (id)     => api.get(`/interviews/${id}`).catch(() => ok(_interviews.find(i => i.id === id))),

  schedule: (userId, data) =>
    api.post(`/interviews/user/${userId}`, data).catch(() => {
      const i = { ...data, id: _interviewId++, userId }
      _interviews = [..._interviews, i]
      return ok(i)
    }),

  update: (id, data) =>
    api.put(`/interviews/${id}`, data).catch(() => {
      _interviews = _interviews.map(i => i.id === id ? { ...i, ...data } : i)
      return ok(_interviews.find(i => i.id === id))
    }),

  delete: (id) =>
    api.delete(`/interviews/${id}`).catch(() => {
      _interviews = _interviews.filter(i => i.id !== id)
      return ok(null)
    }),
}

// ── Notes ─────────────────────────────────────────────────────────────────────
let _notes = [...DUMMY_NOTES]
let _noteId = 100

export const notesAPI = {
  getAll: (userId) => api.get(`/notes/user/${userId}`).catch(() => ok(_notes)),

  create: (userId, data) =>
    api.post(`/notes/user/${userId}`, data).catch(() => {
      const n = { ...data, id: _noteId++, userId, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
      _notes = [n, ..._notes]
      return ok(n)
    }),

  update: (id, data) =>
    api.put(`/notes/${id}`, data).catch(() => {
      _notes = _notes.map(n => n.id === id ? { ...n, ...data, updatedAt: new Date().toISOString() } : n)
      return ok(_notes.find(n => n.id === id))
    }),

  delete: (id) =>
    api.delete(`/notes/${id}`).catch(() => {
      _notes = _notes.filter(n => n.id !== id)
      return ok(null)
    }),

  togglePin: (id) =>
    api.patch(`/notes/${id}/pin`).catch(() => {
      _notes = _notes.map(n => n.id === id ? { ...n, isPinned: !n.isPinned } : n)
      return ok(_notes.find(n => n.id === id))
    }),
}

// ── Analytics ─────────────────────────────────────────────────────────────────
export const analyticsAPI = {
  get: (userId) => api.get(`/analytics/${userId}`).catch(() => ok(DUMMY_ANALYTICS)),
}

// ── AI Mentor ─────────────────────────────────────────────────────────────────
const AI_RESPONSES = {
  MOTIVATION: {
    requestType: 'MOTIVATION',
    headline: 'Daily Motivation from Your AI Mentor',
    message: "You've been on a 14-day streak — that's incredible consistency! Keep pushing, your placement goal is within reach.",
    motivationalQuote: 'Consistency beats intensity. Show up every day.',
    suggestions: ['Log your study session today to maintain the streak', 'Celebrate small wins — every topic completed counts', 'Remember why you started — your goals are worth it!'],
  },
  DAILY_PLAN: {
    requestType: 'DAILY_PLAN',
    headline: 'Your Personalised Study Plan for Today',
    message: "Based on your 72% readiness, here's a balanced 8-hour plan targeting your weak areas.",
    dailyPlan: [
      { key: '08:00 - 09:30', value: '🔥 DSA Practice: 2 problems on Dynamic Programming' },
      { key: '09:30 - 10:00', value: '☕ Short Break + Review yesterday\'s notes' },
      { key: '10:00 - 11:30', value: '📚 Core Subject: System Design Basics' },
      { key: '11:30 - 12:00', value: '📝 Mock Aptitude: 15 questions' },
      { key: '14:00 - 15:00', value: '🎤 HR Practice: Tell me about yourself + 5 behavioral Qs' },
      { key: '15:00 - 16:30', value: '💻 Project/Code Review: Refactor one module' },
      { key: '16:30 - 17:00', value: '📓 Daily Notes: Document what you learned today' },
    ],
    motivationalQuote: 'Code. Debug. Learn. Repeat. That\'s the journey.',
  },
  NEXT_TOPIC: {
    requestType: 'NEXT_TOPIC',
    headline: 'Your Next Recommended Topic',
    message: "Focus on **System Design Basics** (DSA) next. You're at 30% completion. This has high placement weight.",
    nextRecommendedTopic: 'System Design Basics',
    suggestions: ['Start with fundamentals — watch one YouTube tutorial', 'Solve 5 easy problems before jumping to medium', 'Create flashcards for key concepts'],
    motivationalQuote: 'Every expert programmer once stared at a screen confused. You\'re on the right path.',
  },
  READINESS: {
    requestType: 'READINESS',
    headline: 'Your Placement Readiness Prediction',
    message: "At your current pace, you're projected to reach 85% readiness in 3 weeks. Your 14-day streak is a strong signal!",
    predictedReadinessScore: 85,
    suggestions: ['Complete remaining DSA topics to boost by ~8%', 'Schedule 2 more mock interviews this week', 'Update resume to score 85+ for maximum impact'],
    motivationalQuote: 'Your placement is not a destination, it\'s a milestone. Build skills every day.',
  },
  WEAK_AREAS: {
    requestType: 'WEAK_AREAS',
    headline: 'Weak Area Detection & Improvement Plan',
    message: "Analysis of your progress across all topics. Areas needing focused attention:",
    weakAreas: ['Dynamic Programming', 'System Design', 'HR Questions', 'Quantitative Aptitude'],
    strongAreas: ['SQL Queries', 'Python Basics', 'OOP Concepts'],
    suggestions: ['Dedicate 1 hour daily to your weakest topic', 'Use spaced repetition for concepts you keep forgetting', 'Take a mock test every weekend to measure improvement'],
    motivationalQuote: 'The expert in anything was once a beginner. Keep going!',
  },
  ROADMAP: {
    requestType: 'ROADMAP',
    headline: 'Your 8-Week Placement Preparation Roadmap',
    message: "Structured 8-week plan for your profile at IIT Bombay targeting: Google, Microsoft, Amazon, Flipkart",
    roadmapSteps: [
      'Week 1-2: Solidify DSA foundations (Arrays, LinkedList, Stack, Queue)',
      'Week 3-4: Advanced DSA (Trees, Graphs, Heaps, Dynamic Programming)',
      'Week 5: Core Java + Spring Boot + System Design basics',
      'Week 6: Mock interviews — 3 technical + 2 HR sessions',
      'Week 7: Resume polish to 90+ score + aptitude sprint',
      'Week 8: Full mock tests, final HR prep, confidence building',
      'Ongoing: 30 min aptitude daily, 1 coding problem minimum',
    ],
    suggestions: ['Track progress weekly — adjust plan if falling behind', 'Target companies early — tailor prep to their patterns', 'Build 2 strong projects to showcase in interviews'],
    motivationalQuote: 'Success is not final, failure is not fatal: it is the courage to continue that counts.',
  },
  CAREER_INSIGHTS: {
    requestType: 'CAREER_INSIGHTS',
    headline: 'Career Insights & Industry Trends 2025',
    message: "Top companies in 2025 are heavily focusing on these skills for campus placements:",
    suggestions: [
      '🔥 AI/ML awareness is now expected even for SDE roles',
      '📊 System Design skills differentiate top candidates',
      '☁️ Cloud basics (AWS/Azure) are increasingly tested',
      '🧪 Testing fundamentals matter more than ever',
      '🤝 Soft skills account for 40% of final selection decisions',
      '💡 Open source contributions significantly boost profiles',
    ],
    roadmapSteps: [
      'Google: Algorithms, Scalability, Problem Solving (LeetCode Hard)',
      'Microsoft: OOP, Design Patterns, Behavioral (STAR method)',
      'Amazon: Leadership Principles + DSA + System Design',
      'Startups: Full-stack projects + communication + adaptability',
    ],
    motivationalQuote: 'Placement success = Preparation + Persistence + Positive mindset.',
  },
}

export const aiMentorAPI = {
  ask: (userId, requestType, context = '') =>
    api.post('/ai-mentor', { userId, requestType, context })
       .catch(() => ok(AI_RESPONSES[requestType] || AI_RESPONSES.MOTIVATION)),
}

// ── Achievements ──────────────────────────────────────────────────────────────
export const achievementsAPI = {
  getAll:     (userId) => api.get(`/achievements/user/${userId}`).catch(() => ok(DUMMY_ACHIEVEMENTS)),
  getUnlocked:(userId) => api.get(`/achievements/user/${userId}/unlocked`).catch(() => ok(DUMMY_ACHIEVEMENTS.filter(a => a.isUnlocked))),
}

// ── Users ─────────────────────────────────────────────────────────────────────
export const usersAPI = {
  getOne:      (id)       => api.get(`/users/${id}`).catch(() => ok(DUMMY_LEADERBOARD.find(u => u.id === id))),
  update:      (id, data) => api.put(`/users/${id}`, data).catch(() => ok({ ...DUMMY_LEADERBOARD[0], ...data })),
  leaderboard: ()         => api.get('/users/leaderboard').catch(() => ok(DUMMY_LEADERBOARD)),
}

export default api
