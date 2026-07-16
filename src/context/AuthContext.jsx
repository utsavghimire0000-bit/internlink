import React, { createContext, useContext, useEffect, useState } from 'react'
import { storage } from '../utils/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const current = storage.getCurrentUser()
    setUser(current)
    setLoading(false)
  }, [])

  const login = (userRecord) => {
    storage.setCurrentUser(userRecord)
    setUser(userRecord)
  }

  const logout = () => {
    storage.logout()
    setUser(null)
  }

  const refreshUser = (patch) => {
    if (!user) return
    const updated = storage.updateUser(user.id, patch)
    setUser(updated)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
