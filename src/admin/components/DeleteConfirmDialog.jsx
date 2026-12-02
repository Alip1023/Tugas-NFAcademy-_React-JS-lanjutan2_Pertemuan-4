import React, { useEffect, useRef, useState } from 'react'
import AdminIcon from './AdminIcon'
import { useAdminData } from '../AdminDataContext'

export default function DeleteConfirmDialog({ kind, entry, onClose }) {
  const { deleteGenre, deleteAuthor } = useAdminData()
  const [error, setError] = useState('')
  const cancelRef = useRef(null)
  const dialogRef = useRef(null)
  const typeLabel = kind === 'genre' ? 'Genre' : 'Author'

  useEffect(() => {
    const previousFocus = document.activeElement
    cancelRef.current?.focus()
    function onKeyDown(event) {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab' && dialogRef.current) {
        const items = [...dialogRef.current.querySelectorAll('button:not([disabled])')]
        if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1)?.focus() }
        else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0]?.focus() }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = originalOverflow
      previousFocus?.focus?.()
    }
  }, [onClose])

  function confirmDeletion() {
    const result = kind === 'genre' ? deleteGenre(entry.id) : deleteAuthor(entry.id)
    if (!result.ok) { setError(result.message); return }
    onClose()
  }

  return (
    <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="admin-modal admin-confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="admin-confirm-title" aria-describedby="admin-confirm-description" ref={dialogRef}>
        <div className="admin-modal-head">
          <span className="admin-modal-icon admin-modal-icon-danger"><AdminIcon name="warning" size={22}/></span>
          <button type="button" className="admin-icon-button" onClick={onClose} aria-label="Tutup konfirmasi"><AdminIcon name="x" size={21}/></button>
        </div>
        <h2 id="admin-confirm-title">Hapus {typeLabel}?</h2>
        <p className="admin-modal-description" id="admin-confirm-description">Kamu akan menghapus <strong>{entry.name}</strong> dari data {typeLabel.toLocaleLowerCase('id-ID')}. Tindakan ini tidak dapat dibatalkan.</p>
        {error && <p role="alert" className="admin-form-error"><AdminIcon name="info" size={17}/>{error}</p>}
        <div className="admin-modal-actions">
          <button type="button" ref={cancelRef} className="admin-btn admin-btn-ghost" onClick={onClose}>Batal</button>
          <button type="button" className="admin-btn admin-btn-danger" onClick={confirmDeletion}><AdminIcon name="trash" size={17}/> Ya, Hapus {typeLabel}</button>
        </div>
      </section>
    </div>
  )
}
