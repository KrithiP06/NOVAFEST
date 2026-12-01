
import {
  useState,
  useEffect,
  useCallback,
} from 'react'

import { AuthContext } from './AuthContext'

import {
  authApi,
  getToken,
  setToken,
  clearToken,
} from '../services/api'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const logout = useCallback(() => {
    clearToken()
    setUser(null)
  }, [])

  useEffect(() => {
    let active = true

    async function restoreSession() {
      try {
        if (!getToken()) return

        const result = await authApi.me()

        if (active) {
          setUser(result.user)
        }
      } catch {
        if (active) {
          logout()
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    restoreSession()

    window.addEventListener(
      'novafest:unauthorized',
      logout
    )

    return () => {
      active = false

      window.removeEventListener(
        'novafest:unauthorized',
        logout
      )
    }
  }, [logout])

  async function login(credentials) {
    const result = await authApi.login(credentials)

    setToken(result.token)
    setUser(result.user)

    return result.user
  }

  async function signup(details) {
    const result = await authApi.signup(details)

    setToken(result.token)
    setUser(result.user)

    return result.user
  }

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === 'admin',
    isStudent: user?.role === 'student',
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
