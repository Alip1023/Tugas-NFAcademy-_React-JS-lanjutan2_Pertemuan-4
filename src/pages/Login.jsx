import React, { useState } from 'react'
import { Link, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'
import './register.css'
export default function Login() {
  const {user, login} = useAuth()
  const navigate = useNavigate(), location = useLocation()
  const [username, setUsername] = useState(''), [password, setPassword] = useState(''), [error, setError] = useState(''), [visible, setVisible] = useState(false)
  if (user) return <Navigate to={user.role === 'admin' ? '/admin' : '/profile'} replace />
  function submit(e) {
    e.preventDefault(); setError('')
    try {
      const account = login(username, password)
      if (!account) return setError('Username atau password demo tidak sesuai.')
      const from = location.state?.from
      navigate(account.role === 'admin' ? (typeof from === 'string' && /^\/admin(?:\/|$)/.test(from) ? from : '/admin') : '/profile', {replace:true})
    } catch { setError('Penyimpanan browser tidak dapat diakses.') }
  }
  return <section className="registration-section container"><div className="registration-card">
    <aside className="registration-aside"><p className="registration-kicker">BUKUKU / AKSES PENGGUNA</p><h1>Selamat datang kembali.</h1><p>Masuk untuk mengakses akun dan fitur sesuai peranmu.</p><img src="/hero_books.png" alt="Koleksi buku" /></aside>
    <div className="registration-panel"><h2>Masuk akun</h2><p className="registration-muted">Gunakan akun demo untuk mencoba hak akses.</p><form onSubmit={submit}>
      <div className="registration-field"><label htmlFor="login-user">Username</label><input id="login-user" required autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} /></div>
      <div className="registration-field"><label htmlFor="login-pass">Password</label><div className="registration-input-wrap"><input className="with-toggle" id="login-pass" required autoComplete="current-password" type={visible?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} /><button className="registration-toggle" type="button" onClick={()=>setVisible(!visible)}>{visible?'Sembunyikan':'Lihat'}</button></div></div>
      {error && <p role="alert" className="registration-error">{error}</p>}<button className="registration-submit">Masuk</button></form>
      <p className="registration-note">Admin: admin / Admin123!<br/>User: user / User123!<br/>Profil yang baru didaftarkan memakai username sendiri dan password demo User123!, bukan password formulir registrasi.</p><p className="mt-3">Belum memiliki profil? <Link to="/register">Daftar</Link></p></div></div></section>
}
