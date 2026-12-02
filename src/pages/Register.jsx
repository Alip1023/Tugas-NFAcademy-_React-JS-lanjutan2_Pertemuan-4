import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import RegisterField from '../components/RegisterField.jsx'
import { emptyRegistration, registerProfile } from '../auth/registration.js'
import './register.css'

export default function Register() {
  const [values, setValues] = useState({ ...emptyRegistration })
  const [errors, setErrors] = useState({})
  const [visible, setVisible] = useState(false)
  const [profile, setProfile] = useState(null)
  const [storageError, setStorageError] = useState('')
  function handleChange(event) {
    const { name, value } = event.target
    setValues(previous => ({ ...previous, [name]: value }))
    setErrors(previous => ({ ...previous, [name]: undefined, ...(name === 'password' ? { confirmPassword: undefined } : {}) }))
    setStorageError('')
  }
  function handleSubmit(event) {
    event.preventDefault()
    setStorageError('')
    try {
      const result = registerProfile(values, window.localStorage)
      if (result.errors) {
        setErrors(result.errors)
        document.getElementById(`register-${Object.keys(result.errors)[0]}`)?.focus()
        return
      }
      setProfile(result.profile)
      setValues({ ...emptyRegistration })
      setErrors({})
      setVisible(false)
    } catch {
      setStorageError('Data tidak dapat disimpan. Periksa penyimpanan browser lalu coba kembali.')
    }
  }
  const fields = [
    { name: 'fullName', label: 'Nama lengkap', autoComplete: 'name', placeholder: 'Masukkan nama lengkap' },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'nama@email.com' },
    { name: 'username', label: 'Username', autoComplete: 'username', placeholder: 'Contoh: pembacabuku' },
    { name: 'password', label: 'Password', type: visible ? 'text' : 'password', autoComplete: 'new-password', placeholder: 'Minimal 8 karakter' },
    { name: 'confirmPassword', label: 'Konfirmasi password', type: visible ? 'text' : 'password', autoComplete: 'new-password', placeholder: 'Ulangi password' },
  ]
  return <section className="registration-section container">
    <div className="registration-card">
      <aside className="registration-aside">
        <p className="registration-kicker">BUKUKU / MEMBERSHIP</p>
        <h1>Awali cerita<br />barumu.</h1>
        <p>Temukan bacaan favorit dan jelajahi dunia buku bersama BukuKu.</p>
        <img src="/hero_books.png" alt="Koleksi buku BukuKu" />
        <Link to="/" className="registration-back">← Kembali ke katalog</Link>
      </aside>
      <div className="registration-panel">
        {profile ? <div className="registration-success" role="status">
          <span className="registration-check" aria-hidden="true">✓</span>
          <h2>Registrasi berhasil!</h2><p>Selamat datang, <strong>{profile.fullName}</strong>. Profil demo kamu telah tersimpan. Gunakan password demo User123! untuk masuk.</p>
          <Link to="/login" className="registration-submit">Masuk akun</Link>
          <button type="button" className="registration-reset" onClick={() => setProfile(null)}>Daftarkan pengguna lain</button>
        </div> : <>
          <p className="eyebrow">Bergabung dengan BukuKu</p><h2>Buat akun baru</h2>
          <p className="registration-muted">Lengkapi informasi di bawah untuk mendaftar.</p>
          <form noValidate onSubmit={handleSubmit}>
            {fields.map(field => <RegisterField key={field.name} {...field} value={values[field.name]} error={errors[field.name]} onChange={handleChange}>
              {field.name === 'password' ? <button className="registration-toggle" type="button" aria-pressed={visible} onClick={() => setVisible(!visible)}>{visible ? 'Sembunyikan' : 'Lihat'}</button> : null}
            </RegisterField>)}
            {storageError && <p role="alert" className="registration-error">{storageError}</p>}
            <button type="submit" className="registration-submit">Daftar sekarang <span aria-hidden="true">→</span></button>
            <p className="registration-note">Demo pembelajaran: profil disimpan di browser, password tidak disimpan. Bukan autentikasi akun produksi.</p>
          </form>
        </>}
      </div>
    </div>
  </section>
}
