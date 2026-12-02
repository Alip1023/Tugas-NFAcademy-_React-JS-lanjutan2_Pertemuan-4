import React, { createContext, useContext, useState } from 'react'
import {
  editEntry, initialAuthors, initialGenres, loadCollection,
  makeEntry, removeEntry, saveCollection, STORAGE_KEYS,
} from './data/catalog'

const AdminDataContext = createContext(null)

export function AdminDataProvider({ children }) {
  const [genres, setGenres] = useState(() => loadCollection(STORAGE_KEYS.genres, initialGenres))
  const [authors, setAuthors] = useState(() => loadCollection(STORAGE_KEYS.authors, initialAuthors))
  const [notice, setNotice] = useState('')

  function persist(key, collection, setter, message) {
    setter(collection)
    const saved = saveCollection(key, collection)
    setNotice(saved ? message : `${message} Namun, browser tidak mengizinkan penyimpanan permanen.`)
    return { ok: true }
  }

  function addGenre(values) {
    const result = makeEntry('genre', values, genres)
    if (!result.ok) return result
    return persist(STORAGE_KEYS.genres, [result.entry, ...genres], setGenres, 'Genre berhasil ditambahkan.')
  }

  function addAuthor(values) {
    const result = makeEntry('author', values, authors)
    if (!result.ok) return result
    return persist(STORAGE_KEYS.authors, [result.entry, ...authors], setAuthors, 'Author berhasil ditambahkan.')
  }

  function updateGenre(id, values) {
    const result = editEntry('genre', id, values, genres)
    if (!result.ok) return result
    return persist(STORAGE_KEYS.genres, result.collection, setGenres, 'Genre berhasil diperbarui.')
  }

  function updateAuthor(id, values) {
    const result = editEntry('author', id, values, authors)
    if (!result.ok) return result
    return persist(STORAGE_KEYS.authors, result.collection, setAuthors, 'Author berhasil diperbarui.')
  }

  function deleteGenre(id) {
    const result = removeEntry(id, genres)
    if (!result.ok) return result
    return persist(STORAGE_KEYS.genres, result.collection, setGenres, 'Genre berhasil dihapus.')
  }

  function deleteAuthor(id) {
    const result = removeEntry(id, authors)
    if (!result.ok) return result
    return persist(STORAGE_KEYS.authors, result.collection, setAuthors, 'Author berhasil dihapus.')
  }

  return (
    <AdminDataContext.Provider value={{
      genres, authors, notice, setNotice,
      addGenre, addAuthor, updateGenre, updateAuthor, deleteGenre, deleteAuthor,
    }}>
      {children}
    </AdminDataContext.Provider>
  )
}

export function useAdminData() {
  const ctx = useContext(AdminDataContext)
  if (!ctx) throw new Error('useAdminData hanya dapat digunakan di dalam AdminDataProvider')
  return ctx
}
