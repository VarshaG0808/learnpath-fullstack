import { createContext, useContext, useState, useCallback } from 'react'
import { authApi } from '../api/resources'
import { extractErrorMessage } from '../api/client'

const AuthContext = createContext(null)

function loadStoredUser() {
  try {
    const raw = localStorage.getItem('learnpath_user')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadStoredUser)

  const persist = (authResponse) => {
    localStorage.setItem('learnpath_token', authResponse.token)
    localStorage.setItem('learnpath_user', JSON.stringify(authResponse))
    setUser(authResponse)
  }

  const login = useCallback(async (username, password) => {
    try {
      const { data } = await authApi.login({ username, password })
      persist(data)
      return { success: true }
    } catch (err) {
      return { success: false, message: extractErrorMessage(err, 'Invalid username or password') }
    }
  }, [])

  const register = useCallback(async (username, email, password, role) => {
    try {
      const { data } = await authApi.register({ username, email, password, role })
      persist(data)
      return { success: true }
    } catch (err) {
      return { success: false, message: extractErrorMessage(err, 'Registration failed') }
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('learnpath_token')
    localStorage.removeItem('learnpath_user')
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
