import test from 'node:test'
import assert from 'node:assert/strict'
import {
  initialGenres, initialAuthors, makeEntry, normalize, validateEntry,
  loadCollection, saveCollection, STORAGE_KEYS,
} from '../src/admin/data/catalog.js'

test('data contoh Genre dan Author dapat dibaca', () => {
  assert.equal(initialGenres.length, 5)
  assert.equal(initialAuthors.length, 9)
  assert.equal(initialGenres[0].name, 'Pemrograman')
})

test('create genre berhasil dengan data valid dan normalisasi spasi', () => {
  const result = makeEntry('genre', { name: '  Sastra  Indonesia ', description: '  Novel dan puisi  ' }, initialGenres)
  assert.equal(result.ok, true)
  assert.equal(result.entry.name, 'Sastra Indonesia')
  assert.equal(result.entry.description, 'Novel dan puisi')
  assert.ok(result.entry.id.startsWith('g-'))
})

test('nama kosong, terlalu pendek, atau duplikat ditolak', () => {
  assert.equal(validateEntry('genre', { name: '  ' }, initialGenres).ok, false)
  assert.equal(validateEntry('author', { name: 'A' }, initialAuthors).ok, false)
  assert.equal(validateEntry('genre', { name: ' PEMROGRAMAN ' }, initialGenres).ok, false)
})

test('create author dan validasi email', () => {
  assert.equal(makeEntry('author', { name: 'Nama Baru', email: 'tidak-valid' }, initialAuthors).ok, false)
  const result = makeEntry('author', { name: '  Nama   Baru', email: 'hello@example.com', bio: 'Penulis' }, initialAuthors)
  assert.equal(result.ok, true)
  assert.equal(result.entry.name, 'Nama Baru')
  assert.equal(result.entry.email, 'hello@example.com')
})

test('penyimpanan localStorage bisa dibaca kembali dan menangani JSON rusak', () => {
  const data = new Map()
  globalThis.window = { localStorage: { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) } }
  assert.deepEqual(loadCollection(STORAGE_KEYS.genres, initialGenres), initialGenres)
  assert.equal(saveCollection(STORAGE_KEYS.genres, [{ id: 'g-42', name: 'Sastra' }]), true)
  assert.deepEqual(loadCollection(STORAGE_KEYS.genres, initialGenres), [{ id: 'g-42', name: 'Sastra' }])
  data.set(STORAGE_KEYS.genres, 'invalid-json')
  assert.deepEqual(loadCollection(STORAGE_KEYS.genres, initialGenres), initialGenres)
  assert.equal(normalize(' Halo   Dunia '), 'Halo Dunia')
  delete globalThis.window
})

// Tugas React JS lanjutan #2: update dan delete.
import { editEntry, removeEntry } from '../src/admin/data/catalog.js'

test('edit genre mempertahankan ID dan tanggal pembuatan serta mencatat waktu edit', () => {
  const original = initialGenres[0]
  const now = '2026-11-12T10:30:00.000Z'
  const result = editEntry('genre', original.id, {
    name: '  Pemrograman  ', description: '  Koleksi   coding terbaru  ',
  }, initialGenres, now)
  assert.equal(result.ok, true)
  assert.equal(result.entry.id, original.id)
  assert.equal(result.entry.createdAt, original.createdAt)
  assert.equal(result.entry.updatedAt, now)
  assert.equal(result.entry.name, 'Pemrograman')
  assert.equal(result.entry.description, 'Koleksi coding terbaru')
  assert.equal(result.collection.length, initialGenres.length)
  assert.equal(initialGenres[0].description, 'Bahasa pemrograman, framework, dan pengembangan aplikasi.')
})

test('edit genre menolak nama duplikat milik genre lain tetapi menerima nama sendiri', () => {
  const duplicate = editEntry('genre', initialGenres[0].id, { name: '  teknologi  ' }, initialGenres)
  assert.equal(duplicate.ok, false)
  assert.match(duplicate.message, /sudah terdaftar/)
  assert.equal(editEntry('genre', initialGenres[0].id, { name: 'PEMROGRAMAN' }, initialGenres).ok, true)
})

test('edit author memvalidasi email dan mempertahankan identitas penulis', () => {
  const original = initialAuthors[0]
  assert.equal(editEntry('author', original.id, { name: original.name, email: 'invalid' }, initialAuthors).ok, false)
  const result = editEntry('author', original.id, { name: '  Nama Penulis Baru  ', email: 'baru@example.com', bio: '  Bio  diperbarui ' }, initialAuthors)
  assert.equal(result.ok, true)
  assert.equal(result.entry.id, original.id)
  assert.equal(result.entry.email, 'baru@example.com')
  assert.equal(result.entry.bio, 'Bio diperbarui')
  assert.equal(result.entry.createdAt, original.createdAt)
})

test('delete hanya menghapus ID yang dipilih dan menolak ID tidak dikenal', () => {
  const id = initialGenres[1].id
  const result = removeEntry(id, initialGenres)
  assert.equal(result.ok, true)
  assert.equal(result.collection.length, initialGenres.length - 1)
  assert.equal(result.collection.some((item) => item.id === id), false)
  assert.equal(result.collection.some((item) => item.id === initialGenres[0].id), true)
  assert.equal(removeEntry('tidak-ada', initialGenres).ok, false)
  assert.equal(editEntry('genre', 'tidak-ada', { name: 'Genre Baru' }, initialGenres).ok, false)
})

test('update dan delete tersimpan di localStorage, termasuk koleksi kosong setelah reload', () => {
  const data = new Map()
  globalThis.window = { localStorage: { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) } }
  try {
    const edited = editEntry('author', initialAuthors[0].id, { name: 'Penulis Edit', email: '', bio: '' }, initialAuthors)
    assert.equal(saveCollection(STORAGE_KEYS.authors, edited.collection), true)
    assert.equal(loadCollection(STORAGE_KEYS.authors, initialAuthors)[0].name, 'Penulis Edit')
    assert.equal(saveCollection(STORAGE_KEYS.genres, []), true)
    assert.deepEqual(loadCollection(STORAGE_KEYS.genres, initialGenres), [])
  } finally {
    delete globalThis.window
  }
})

test('delete author mempertahankan semua penulis selain ID pilihan', () => {
  const selected = initialAuthors[2]
  const result = removeEntry(selected.id, initialAuthors)
  assert.equal(result.ok, true)
  assert.deepEqual(result.collection, initialAuthors.filter(author => author.id !== selected.id))
  assert.equal(initialAuthors.length, 9)
})

test('update genre tidak mengubah data genre lain', () => {
  const result = editEntry('genre', initialGenres[0].id, { name: 'Sastra', description: 'Koleksi sastra' }, initialGenres)
  assert.equal(result.ok, true)
  assert.deepEqual(result.collection.slice(1), initialGenres.slice(1))
})
