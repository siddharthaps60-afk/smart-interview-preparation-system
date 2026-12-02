import { createContext, useContext, useEffect, useState } from 'react'
import { authAPI, userAPI } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const init = async () => {
      const stored = localStorage.getItem('sips_user')
      const token = localStorage.getItem('sips_token')
      if (stored && token) {
        try {
          setUser(JSON.parse(stored))
        } catch {
          localStorage.removeItem('sips_user')
          localStorage.removeItem('sips_token')
        }
      }
      setLoading(false)
    }
    init()
  }, [])

  const login = async (email, password) => {
    try {
      const { data } = await authAPI.login(email, password)
      const userData = {
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
        experience: data.user.experience,
        joinedAt: data.user.joined_at,
      }
      localStorage.setItem('sips_user', JSON.stringify(userData))
      localStorage.setItem('sips_token', data.access_token)
      setUser(userData)
      return userData
    } catch (err) {
      throw new Error(err.response?.data?.detail || 'Login failed')
    }
  }

  const register = async (name, email, password) => {
    try {
      const { data } = await authAPI.register(name, email, password)
      const userData = {
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
        experience: data.user.experience,
        joinedAt: data.user.joined_at,
      }
      localStorage.setItem('sips_user', JSON.stringify(userData))
      localStorage.setItem('sips_token', data.access_token)
      setUser(userData)
      return userData
    } catch (err) {
      throw new Error(err.response?.data?.detail || 'Registration failed')
    }
  }

  const logout = () => {
    localStorage.removeItem('sips_user')
    localStorage.removeItem('sips_token')
    setUser(null)
  }

  const updateProfile = async (updates) => {
    try {
      const { data } = await userAPI.updateProfile(updates)
      const userData = {
        id: data.id,
        name: data.name,
        email: data.email,
        role: data.role,
        experience: data.experience,
        joinedAt: data.joined_at,
      }
      localStorage.setItem('sips_user', JSON.stringify(userData))
      setUser(userData)
      return userData
    } catch (err) {
      // Fallback: update locally if backend unavailable
      const updated = { ...user, ...updates }
      localStorage.setItem('sips_user', JSON.stringify(updated))
      setUser(updated)
      return updated
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
