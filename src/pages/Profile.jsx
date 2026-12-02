import React from 'react'
import { useAuth } from '../auth/AuthContext.jsx'
import { Link } from 'react-router-dom'
export default function Profile() {
  const {user} = useAuth()
  return <section className="container py-5"><div className="card shadow-sm mx-auto p-4" style={{maxWidth:600}}><h1 className="h3">Profil pengguna</h1><p>Selamat datang, {user.fullName}.</p><dl><dt>Username</dt><dd>{user.username}</dd><dt>Email</dt><dd>{user.email}</dd><dt>Hak akses</dt><dd><span className="badge bg-secondary">{user.role}</span></dd></dl><Link to="/">Kembali ke beranda</Link></div></section>
}
