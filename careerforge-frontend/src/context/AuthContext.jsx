import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { authAPI } from '../services/api'
import toast from 'react-hot-toast'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [token, setToken]     = useState(null)
  const [loading, setLoading] = useState(true)

  // Rehydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('cf_user')
      const storedToken = localStorage.getItem('cf_token')
      if (stored && storedToken) {
        setUser(JSON.parse(stored))
        setToken(storedToken)
      }
    } catch { /* ignore */ }
    setLoading(false)
  }, [])

  const login = useCallback(async (email, password) => {
    const res = await authAPI.login({ email, password })
    const { user: u, token: t } = res.data.data
    setUser(u)
    setToken(t)
    localStorage.setItem('cf_user',  JSON.stringify(u))
    localStorage.setItem('cf_token', t)
    return u
  }, [])

  const register = useCallback(async (formData) => {
    const res = await authAPI.register(formData)
    const { user: u, token: t } = res.data.data
    setUser(u)
    setToken(t)
    localStorage.setItem('cf_user',  JSON.stringify(u))
    localStorage.setItem('cf_token', t)
    return u
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('cf_user')
    localStorage.removeItem('cf_token')
    toast.success('Logged out successfully')
  }, [])

  const updateUser = useCallback((updated) => {
    setUser(updated)
    localStorage.setItem('cf_user', JSON.stringify(updated))
  }, [])

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
