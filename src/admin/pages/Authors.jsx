import React, { useState } from 'react'
import { useAdminData } from '../AdminDataContext'
import { formatDate, initials } from '../data/catalog'
import AdminIcon from '../components/AdminIcon'
import CreateDialog from '../components/CreateDialog'
import DeleteConfirmDialog from '../components/DeleteConfirmDialog'

export default function Authors() {
  const { authors } = useAdminData()
  const [search, setSearch] = useState('')
  const [createOpen, setCreateOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const filtered = authors.filter((author) =>
    `${author.name} ${author.email ?? ''} ${author.bio ?? ''}`.toLocaleLowerCase('id-ID').includes(search.trim().toLocaleLowerCase('id-ID'))
  )

  return (
    <div>
      <div className="admin-page-label"><span /> DATA MASTER</div>
      <div className="admin-page-heading admin-page-heading-with-action">
        <div><h1>Data Author</h1><p>Tambah, edit, dan hapus informasi penulis buku dengan mudah.</p></div>
        <button type="button" className="admin-btn admin-btn-primary admin-add-button" onClick={() => setCreateOpen(true)}><AdminIcon name="plus" size={19}/> Tambah Author</button>
      </div>
      <section className="admin-overview-banner admin-overview-banner-author">
        <span className="admin-overview-banner-icon"><AdminIcon name="users" size={24}/></span>
        <div><strong>{authors.length} Author Tersimpan</strong><p>Semua informasi penulis tersusun rapi di dalam satu tempat.</p></div>
        <span className="admin-banner-decoration" aria-hidden="true"><AdminIcon name="users" size={50}/></span>
      </section>
      <section className="admin-table-card" aria-label="Daftar author">
        <div className="admin-table-head">
          <div><h2>Daftar Author</h2><p>Menampilkan {filtered.length} dari {authors.length} penulis</p></div>
          <label className="admin-search"><AdminIcon name="search" size={19}/><span className="visually-hidden">Cari author</span>
            <input type="search" placeholder="Cari nama, email, atau bio..." value={search} onChange={(event) => setSearch(event.target.value)}/>
          </label>
        </div>
        <div className="admin-table-scroll">
          <table className="admin-table">
            <thead><tr><th>NO.</th><th>NAMA PENULIS</th><th>EMAIL</th><th>BIOGRAFI</th><th>TANGGAL DIBUAT</th><th>AKSI</th></tr></thead>
            <tbody>{filtered.map((author, index) => (
              <tr key={author.id}>
                <td className="admin-index">{String(index + 1).padStart(2, '0')}</td>
                <td><div className="admin-author-name"><span className={`admin-author-avatar admin-author-avatar-${index % 4}`}>{initials(author.name)}</span><strong>{author.name}</strong></div></td>
                <td className="admin-email-cell">{author.email ? <a href={`mailto:${author.email}`}>{author.email}</a> : <span className="admin-muted">Belum diisi</span>}</td>
                <td className="admin-desc-cell">{author.bio || <span className="admin-muted">Belum ada biografi</span>}</td>
                <td className="admin-date-cell">{formatDate(author.createdAt)}</td>
                <td><div className="admin-row-actions">
                  <button type="button" className="admin-action-btn admin-action-edit" onClick={() => setEditing(author)} aria-label={`Edit author ${author.name}`} title={`Edit ${author.name}`}><AdminIcon name="edit" size={15}/> Edit</button>
                  <button type="button" className="admin-action-btn admin-action-delete" onClick={() => setDeleting(author)} aria-label={`Hapus author ${author.name}`} title={`Hapus ${author.name}`}><AdminIcon name="trash" size={15}/> Hapus</button>
                </div></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        {!filtered.length && <div className="admin-empty"><AdminIcon name="search" size={30}/>
          <h3>{authors.length ? 'Author tidak ditemukan' : 'Belum ada author'}</h3>
          <p>{authors.length ? 'Coba gunakan kata kunci lain atau tambahkan author baru.' : 'Klik tombol Tambah Author untuk memasukkan penulis pertama.'}</p>
          {Boolean(search) && <button type="button" onClick={() => setSearch('')}>Hapus pencarian</button>}
        </div>}
        <div className="admin-table-bottom"><span>Menampilkan <strong>{filtered.length}</strong> data</span><span>Data disimpan secara lokal</span></div>
      </section>
      {createOpen && <CreateDialog kind="author" onClose={() => setCreateOpen(false)}/>}
      {editing && <CreateDialog key={editing.id} kind="author" entry={editing} onClose={() => setEditing(null)}/>}
      {deleting && <DeleteConfirmDialog kind="author" entry={deleting} onClose={() => setDeleting(null)}/>}
    </div>
  )
}
