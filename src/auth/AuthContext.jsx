import React, { createContext, useContext, useState } from 'react'
import { authenticate, readSession, saveSession, clearSession } from './authorization.js'
const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readSession(window.sessionStorage))
  function login(username, password) {
    const account = authenticate(username, password, window.localStorage)
    if (account) { saveSession(window.sessionStorage, account); setUser(account) }
    return account
  }
  function logout() { clearSession(window.sessionStorage); setUser(null) }
  return <AuthContext.Provider value={{user, login, logout}}>{children}</AuthContext.Provider>
}
export function useAuth() { return useContext(AuthContext) }
