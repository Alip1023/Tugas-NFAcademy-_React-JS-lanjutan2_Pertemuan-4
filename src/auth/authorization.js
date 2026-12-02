import { readUsers } from './registration.js'
export const sessionKey = 'bukuku.session.v1'
export const demoAdmin = { username: 'admin', fullName: 'Administrator', email: 'admin@bukuku.test', role: 'admin' }
export const demoUser = { username: 'user', fullName: 'Pembaca Buku', email: 'user@bukuku.test', role: 'user' }
export function authenticate(username, password, storage) {
  const name = username.trim().toLowerCase()
  if (name === 'admin') return password === 'Admin123!' ? {...demoAdmin} : null
  if (name === 'user') return password === 'User123!' ? {...demoUser} : null
  // Existing registration stores profiles only. This is explicitly a demo login.
  const profile = readUsers(storage).find(u => u.username.toLowerCase() === name)
  return profile && password === 'User123!' ? {...profile, role: 'user'} : null
}
export function readSession(storage) {
  try {
    const value = JSON.parse(storage.getItem(sessionKey) || 'null')
    return value && typeof value.username === 'string' && ['admin', 'user'].includes(value.role) ? value : null
  } catch { return null }
}
export function saveSession(storage, user) { storage.setItem(sessionKey, JSON.stringify(user)) }
export function clearSession(storage) { storage.removeItem(sessionKey) }
export function accessDecision(user, roles = ['admin', 'user']) {
  if (!user) return 'login'
  return roles.includes(user.role) ? 'allow' : 'denied'
}
