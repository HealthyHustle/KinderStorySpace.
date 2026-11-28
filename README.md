# Kinder Story Space: Interactive Children's Storytelling & PGPAUD Learning Platform

Platform edukasi interaktif berbasis web untuk mendukung media pembelajaran Pendidikan Guru Pendidikan Anak Usia Dini (**PGPAUD**) bagi mahasiswa PGPAUD, guru PAUD, dosen, dan orang tua.

## Fitur Utama

1. **Autentikasi Nyata & Role-Based Access Control (RBAC)**
   - Halaman Login, Register (Nama Lengkap, Status: Mahasiswa/Guru/Dosen/Orang Tua, Gmail, Password, Asal Instansi / "Tidak Ada Instansi"), dan Reset Password.
   - Proteksi rute: pengguna wajib login sebelum mengakses `/home`, `/stories`, `/modules`, `/about`, dan `/profile`.
   - Password disimpan dengan `scrypt` + random salt (backend lokal SQLite) atau Firebase Authentication.
   - Role `admin` hanya ditetapkan di sisi backend/database (`ADMIN_EMAIL` / Firestore), **tidak pernah** dari formulir registrasi publik.
2. **Multi-Page Routing (React Router)**
   - `/login`, `/register`
   - `/home`: Hero interaktif, Cerita Terpopuler (**Malin Kundang** menggunakan seluruh aset yang disediakan), AI Storytelling, Informasi Website, dan 3 Keunggulan Utama.
   - `/stories`: Katalog 10 buku cerita anak dwibahasa dengan pencarian, filter kategori, filter usia, sorting, serta Kinder AI Storyteller Studio.
   - `/stories/:slug`: Halaman membaca interaktif dua bahasa (Indonesia & English), AI Voice Narration (Web Speech API), progres membaca tersimpan di database, serta pengalaman interaktif 10 ilustrasi & 3 akhir bahagia **Malin Kundang** + papan refleksi.
   - `/modules`: 6 Modul Pembelajaran PGPAUD lengkap (tujuan, materi inti, submateri + penerapan PAUD, aktivitas, rangkuman, refleksi, handout unduhan, dan kuis evaluasi bergradasi).
   - `/about`: Latar Belakang, Visi, Misi, Tujuan Platform, dan Target Pengguna.
   - `/profile`: User Dashboard (informasi profil, badge status akun dari database, riwayat membaca + tombol lanjutkan membaca, progres modul, riwayat aktivitas, edit profil & upload foto profil opsional).
   - `/admin`: Admin Dashboard khusus role `admin` (statistik database aktual, CRUD buku cerita + upload cover/ilustrasi, CRUD modul PGPAUD + kuis + file pendukung, manajemen pengguna + akses Gmail terotorisasi + aktivasi/nonaktifkan akun).

---

## Cara Menjalankan di Lokal (Siap Jalan Langsung)

### 1. Instalasi Dependensi
```bash
npm install
```

### 2. Konfigurasi Environment Variables
Salin `.env.example` menjadi `.env`:
```bash
copy .env.example .env
```

Isi variabel yang diperlukan di `.env`:
- **`GEMINI_API_KEY`**: API key dari [Google AI Studio](https://aistudio.google.com/apikey) untuk mengaktifkan **Kinder AI Storyteller** secara generatif melalui backend Express (API key **tidak pernah** dikirim ke frontend).
  - *Jika `GEMINI_API_KEY` belum diisi, sistem secara transparan berjalan dalam Mode Kurasi Offline dengan pemberitahuan jelas di antarmuka.*
- **`ADMIN_EMAIL` & `ADMIN_PASSWORD`**: Kredensial akun Administrator awal yang disiapkan oleh backend saat inisialisasi database pertama kali (default lokal: `admin.pgpaud@gmail.com` / `AdminKinder#2026`). Ubah sebelum produksi.
- **`JWT_SECRET`**: Kunci rahasia penandatanganan sesi token JWT.

### 3. Jalankan Frontend & Backend Bersamaan
```bash
npm run dev
```
- Frontend Vite: `http://localhost:5173`
- Backend API Express + SQLite: `http://localhost:4000` (otomatis ter-proxy lewat `/api` dan `/uploads`).

### 4. Build Produksi
```bash
npm run build
npm start
```

---

## Konfigurasi Firebase (Opsional untuk Deployment Cloud)

Aplikasi sudah menyertakan SDK Firebase (`src/services/firebase.ts`), `firestore.rules`, dan `storage.rules`.
Untuk mengaktifkan Firebase Authentication, Cloud Firestore, dan Firebase Storage:
1. Buat project di [Firebase Console](https://console.firebase.google.com/), aktifkan **Email/Password Authentication**, **Cloud Firestore**, dan **Firebase Storage**.
2. Deploy aturan keamanan `firestore.rules` dan `storage.rules` agar:
   - Data Gmail di koleksi `users/{uid}` hanya dapat dibaca oleh pemilik akun atau `admin`.
   - Pengguna biasa tidak dapat mengubah field `role` maupun `accountStatus`.
3. Isi variabel `VITE_FIREBASE_*` pada file `.env`.
4. Tetapkan akun admin secara aman langsung melalui Firebase Console / Admin SDK dengan mengatur `role: "admin"` pada dokumen `users/{adminUid}`.
