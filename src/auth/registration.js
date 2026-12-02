export const emptyRegistration = { fullName: '', email: '', username: '', password: '', confirmPassword: '' }
export const storageKey = 'bukuku.registeredUsers.v1'

export function validateRegistration(values, users = []) {
  const errors = {}
  const fullName = values.fullName.trim()
  const email = values.email.trim().toLowerCase()
  const username = values.username.trim().toLowerCase()
  if (!fullName) errors.fullName = 'Nama lengkap wajib diisi.'
  if (!email) errors.email = 'Email wajib diisi.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Format email tidak valid.'
  else if (users.some(user => user.email.toLowerCase() === email)) errors.email = 'Email sudah terdaftar.'
  if (!username) errors.username = 'Username wajib diisi.'
  else if (!/^[a-z0-9_]{3,24}$/i.test(username)) errors.username = 'Gunakan 3–24 huruf, angka, atau garis bawah.'
  else if (["admin", "user"].includes(username) || users.some(user => user.username.toLowerCase() === username)) errors.username = 'Username sudah digunakan.'
  if (!values.password.trim()) errors.password = 'Password wajib diisi.'
  else if (values.password.length < 8) errors.password = 'Password minimal 8 karakter.'
  if (!values.confirmPassword) errors.confirmPassword = 'Konfirmasi password wajib diisi.'
  else if (values.password !== values.confirmPassword) errors.confirmPassword = 'Password tidak sama.'
  return errors
}

// Demo frontend: only save the public profile, never the password.
export function createProfile(values) {
  return { fullName: values.fullName.trim(), email: values.email.trim().toLowerCase(), username: values.username.trim() }
}
export function readUsers(storage) {
  const raw = storage.getItem(storageKey)
  if (!raw) return []
  const users = JSON.parse(raw)
  if (!Array.isArray(users) || users.some(u => typeof u?.email !== 'string' || typeof u?.username !== 'string')) throw new Error('Invalid stored data')
  return users
}
export function registerProfile(values, storage) {
  const users = readUsers(storage)
  const errors = validateRegistration(values, users)
  if (Object.keys(errors).length) return { errors }
  const profile = createProfile(values)
  storage.setItem(storageKey, JSON.stringify([...users, profile]))
  return { profile }
}
