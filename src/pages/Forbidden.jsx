import React from 'react'
import { Link } from 'react-router-dom'
export default function Forbidden() { return <section className="container py-5 text-center"><h1>403 – Akses ditolak</h1><p>Halaman ini hanya dapat diakses oleh administrator.</p><Link className="btn btn-outline-dark" to="/">Kembali ke beranda</Link></section> }
