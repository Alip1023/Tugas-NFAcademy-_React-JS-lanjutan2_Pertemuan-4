# BukuKu — Tugas React JS Lanjutan #2

Website toko buku **BukuKu** berbasis React 18, Vite, React Router, dan Bootstrap. Proyek ini melanjutkan tugas sebelumnya (fitur Read dan Create) dengan melengkapi fitur **Update dan Delete untuk Genre dan Author** pada halaman Admin. Seluruh halaman toko yang sudah ada tetap tersedia.

## Fitur admin

| Fitur | Genre (`/admin/genres`) | Author (`/admin/authors`) |
| --- | --- | --- |
| Read | Tabel data, deskripsi, tanggal, pencarian | Tabel nama, email, biografi, tanggal, pencarian |
| Create | Tombol **Tambah Genre** | Tombol **Tambah Author** |
| **Update** | Tombol **Edit** di tiap baris → formulir terisi otomatis → simpan | Tombol **Edit** di tiap baris → formulir terisi otomatis → simpan |
| **Delete** | Tombol **Hapus** → konfirmasi → data terhapus | Tombol **Hapus** → konfirmasi → data terhapus |

Fitur tambahan: validasi nama wajib diisi, panjang minimal 2 karakter, pencegahan nama duplikat (edit tidak menolak nama sendiri), validasi format email author, notifikasi berhasil, dialog yang dapat ditutup dengan Escape, desain responsif. Identitas (`id`) dan tanggal pembuatan (`createdAt`) tidak berubah ketika data di-update.

**Penyimpanan data:** seluruh fitur menggunakan **localStorage** browser. Data yang ditambah, diedit, atau dihapus akan tetap konsisten setelah refresh *pada browser yang sama*. Hapus juga tetap berlaku untuk data contoh. Tidak ada backend/database/login dalam proyek awal ini; ini adalah CRUD **lokal** yang sesuai ruang lingkup fitur front-end tugas. Akses `/admin` belum memerlukan autentikasi.

## Langkah menjalankan aplikasi

1. Ekstrak ZIP, lalu buka **folder hasil ekstraksi yang langsung berisi `package.json`** dengan VS Code.
2. Buka terminal (Terminal → New Terminal).
3. Jalankan:

```bash
npm install
npm run dev
```

4. Buka alamat dari Vite, biasanya `http://localhost:5173`.
5. Masuk ke **Admin** → **Genre** atau **Author** untuk mencoba fitur.

> Jika muncul error `ENOENT package.json`, berarti terminal berada di folder yang salah. Masuk ke folder yang memiliki file `package.json` dengan perintah `cd`, lalu ulangi `npm install`.

### Pengujian dan build

```bash
npm test
npm run build
```

## Cara menguji Update dan Delete

1. Buka `/admin/genres`, pilih salah satu genre, klik **Edit**. Ubah nama atau deskripsi, lalu klik **Simpan Perubahan**.
2. Cek bahwa baris yang sama telah diperbarui dan jumlah genre tidak bertambah. Refresh halaman untuk memastikan perubahannya tersimpan.
3. Coba mengubah namanya menjadi nama genre lain. Sistem harus menolak duplikasi.
4. Klik **Hapus** pada salah satu genre. Pilih **Batal** untuk menguji bahwa data masih ada. Ulangi dan pilih **Ya, Hapus Genre** untuk menghapusnya.
5. Refresh halaman untuk memastikan genre yang dihapus tidak muncul kembali.
6. Ulangi langkah serupa pada `/admin/authors`. Perbarui nama, email, atau biografi. Pastikan email tidak valid ditolak.
7. Halaman **Dashboard** akan mengikuti jumlah Genre dan Author tersimpan.

## Struktur folder relevan

```text
src/admin/
  AdminDataContext.jsx             # state, Create, Update, Delete, localStorage
  data/catalog.js                  # seed data, validasi, editEntry, removeEntry
  components/
    CreateDialog.jsx               # formulir tambah/edit reusable
    DeleteConfirmDialog.jsx        # dialog konfirmasi hapus
    AdminIcon.jsx                  # SVG icon termasuk edit/hapus
  pages/
    Genres.jsx                     # CRUD Genre
    Authors.jsx                    # CRUD Author
  admin.css                        # tampilan tombol aksi dan dialog

tests/catalog.test.js              # tes otomatis Create/Read/Update/Delete
```

## Pengumpulan sesuai PDF instruksi dosen

1. Buat repository GitHub baru, pilih **Private**.
2. Upload isi folder proyek (`package.json`, `src`, `public`, dll). Jangan upload `node_modules` atau `dist` (`.gitignore` sudah tersedia).
3. Di GitHub, buka **Settings → Collaborators** dan undang username mentor masing-masing.
4. Salin URL repository GitHub; buat dokumen Microsoft Word berisi nama, NIM, dan URL repository.
5. Ekspor Word menjadi **PDF** dan kumpulkan PDF tersebut ke LMS.

GitHub private repository dan undangan mentor **tidak dibuat otomatis**; perlu dilakukan di akun GitHub milik mahasiswa.

## Hasil pemeriksaan

12 pengujian otomatis lulus, termasuk update Genre, update Author, delete Genre, delete Author, validasi dan penyimpanan lokal. Build dan pengujian antarmuka belum diverifikasi karena dependensi npm tidak tersedia di lingkungan pemeriksaan.

## Tugas React JS Lanjutan #3 — Registrasi Pengguna

Buka menu **Daftar** atau `/register`. Form menggunakan controlled components dan `useState`. Validasi meliputi kolom wajib, format email, username 3–24 karakter, password minimal 8 karakter, konfirmasi password, dan duplikasi email/username. Profil demo tersimpan di localStorage; password tidak disimpan. Ini bukan sistem autentikasi produksi. Fitur admin Genre dan Author tetap tersedia.

Jalankan `npm install`, `npm run dev`, dan `npm test`. Gunakan Node.js minimal 22.12 atau versi kompatibel Vite yang tercantum pada package.json. Jika membuat repository baru untuk tugas #3, gunakan visibilitas Private, undang mentor, salin link ke Word, dan unggah Word ke LMS.

## Pertemuan 4 — Routing & Hak Akses

Jalankan `npm install`, `npm run dev`, dan `npm test`. Gunakan Node.js yang memenuhi persyaratan Vite (22.12+ atau 20.19+).

- Admin demo: `admin` / `Admin123!`
- User demo: `user` / `User123!`
- Profil hasil registrasi: username sendiri / `User123!` (password demo bersama; password registrasi tidak disimpan).
- `/`, `/team`, `/contact`, `/register`, `/login` adalah halaman publik.
- `/profile` memerlukan login admin atau user.
- `/admin`, `/admin/genres`, `/admin/authors` hanya untuk admin. Guest dialihkan ke login, user ke `/forbidden`.
- AuthContext menyimpan sesi pada sessionStorage. ProtectedRoute menjaga route induk dan seluruh child route. Logout menghapus sesi.

Ini simulasi pembelajaran frontend; akun demo dan sessionStorage dapat dimanipulasi oleh pengguna. Jangan gunakan kredensial nyata. Autentikasi dan otorisasi produksi harus dilakukan pada backend.

Uji manual: buka /admin tanpa login, login user dan akses /admin, logout, login admin dan buka genre/author, refresh, lalu logout dan coba /admin lagi.
