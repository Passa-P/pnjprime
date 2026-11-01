# DOKUMENTASI API BACKEND — PNJ PRIME
Dokumentasi teknis kontrak API backend untuk integrasi tim Frontend dan pengujian endpoint.

---

## 1. INFORMASI UMUM & STANDAR API

* **Base URL**: `http://localhost:8000/api`
* **Default Headers**:
  ```http
  Accept: application/json
  Content-Type: application/json
  ```
* **Authentication Header** (Untuk endpoint terproteksi):
  ```http
  Authorization: Bearer <token_sanctum>
  ```
* **Format Standar Response**:
  ```json
  {
    "success": true,
    "message": "Pesan deskriptif keberhasilan",
    "data": { ... }
  }
  ```
* **Format Standar Error (422 / 401 / 403)**:
  ```json
  {
    "message": "Pesan kegagalan atau validasi.",
    "errors": {
      "field_name": ["Detail pesan error"]
    }
  }
  ```

---

## 2. AKUN DEFAULT UNTUK PENGUJIAN (TESTING)

Semua akun default aktif dan tersimpan di database:

| Role | Email | Password | Hak Akses Utama |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `superadmin@pnjprime.com` | `superadmin123` | Manajemen Pengguna & Tata Kelola Sistem |
| **Admin RTPU** | `adminrtpu@pnjprime.com` | `adminrtpu123` | Kelola Katalog Global, Verifikasi Order & Bayar |
| **Admin P3M** | `adminp3m@pnjprime.com` | `adminp3m123` | Riset Produk Unggulan & Kelola Katalog Sendiri |
| **Admin Pengelola** *(7 Jurusan)* | `admin.mesin@pnjprime.com`<br>`admin.tik@pnjprime.com`<br>*(dll)* | `pengelola123` | Kelola Produk, Ruangan, Jasa Sendiri (Identik Admin P3M) |
| **Pimpinan RTPU** | `pimpinanrtpu@pnjprime.com`| `pimpinan123` | Verifikasi Persetujuan Produk Unggulan & Katalog Pengelola |
| **Direktur** | `direktur@pnjprime.com` | `direktur123` | Dashboard Eksekutif, Laporan Tren Pendapatan & Layanan |
| **Customer** | `customer@demo.com` | `customer123` | Katalog Publik, Order Layanan, Pembayaran |

---

## 3. MODUL AUTENTIKASI (UC-01, UC-02 & SELLER ONBOARDING)

### A. Login Akun (UC-01)
* **Endpoint**: `POST /auth/login`
* **Akses**: Publik
* **Request Body**:
  ```json
  {
    "email": "customer@demo.com",
    "password": "customer123"
  }
  ```
* **Response Sukses (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Login berhasil.",
    "data": {
      "token": "1|IKSTGZ3kWjYPZ...",
      "user": {
        "id_user": 6,
        "nama_user": "Customer Demo",
        "email": "customer@demo.com",
        "jurusan": null,
        "no_telp": "086666666666",
        "status": "aktif",
        "role": "Customer"
      },
      "permissions": {
        "DASHBOARD_VIEW": { "tambah": false, "ubah": false, "hapus": false },
        "PRODUK_VIEW": { "tambah": false, "ubah": false, "hapus": false }
      }
    }
  }
  ```

### B. Registrasi Customer Baru (UC-02)
* **Endpoint**: `POST /auth/register`
* **Akses**: Publik
* **Request Body**:
  ```json
  {
    "nama_user": "Ahmad Dani",
    "email": "ahmad@contoh.com",
    "password": "password123",
    "password_confirmation": "password123",
    "no_telp": "081234567890",
    "alamat": "Jl. Margonda Raya No. 100 Depok",
    "no_ktp": "3276011122334455",
    "no_npwp": "09.123.456.7-890.000"
  }
  ```
* **Response Sukses (201 Created)**: Mengembalikan token dan profil user baru.

### C. Pendaftaran Admin Pengelola / Seller Jurusan (Seller Onboarding)
* **Endpoint**: `POST /auth/register-pengelola`
* **Akses**: Publik
* **Request Body**:
  ```json
  {
    "nama_user": "Admin Pengelola Mesin",
    "email": "pengelola.mesin@pnjprime.com",
    "password": "password123",
    "password_confirmation": "password123",
    "jurusan": "Teknik Mesin",
    "no_telp": "081234567899",
    "alamat": "Gedung Jurusan Mesin PNJ",
    "no_ktp": "3276011122339999",
    "no_npwp": "09.123.456.7-999.000"
  }
  ```
* **Catatan Nilai `jurusan`**: Harus salah satu dari 7 jurusan PNJ:
  1. `Teknik Mesin`
  2. `Teknik Elektro`
  3. `Teknik Sipil`
  4. `Teknik Informatika dan Komputer`
  5. `Teknik Grafika dan Penerbitan`
  6. `Akuntansi`
  7. `Administrasi Niaga`
* **Response Sukses (201 Created)**: Akun dibuat dengan status `menunggu_verifikasi` hingga disetujui Pimpinan RTPU.

### D. Profil User Aktif
* **Endpoint**: `GET /auth/me`
* **Headers**: `Authorization: Bearer <token>`
* **Response Sukses (200 OK)**: Mengembalikan data profil (termasuk `jurusan`) dan matriks izin pengguna aktif.

### E. Logout
* **Endpoint**: `POST /auth/logout`
* **Headers**: `Authorization: Bearer <token>`
* **Response Sukses (200 OK)**: Token aktif dicabut dari database.

---

## 4. TAHAP 4: MODUL PRODUK UNGGULAN P3M (UC-09, 10, 11, 12, 19)

### A. List Pengajuan Produk Riset (Admin P3M & Super Admin)
* **Endpoint**: `GET /p3m/produk-unggulan`
* **Headers**: `Authorization: Bearer <token>` (Role: `Admin P3M`, `Super Admin`)
* **Query Params (Opsional)**:
  * `status`: Filter status (`Menunggu Verifikasi`, `Disetujui`, `Ditolak`, `Revisi`)
  * `search`: Kata kunci pencarian judul/deskripsi produk
  * `per_page`: Jumlah item per halaman (default: `10`)
  * `page`: Nomor halaman pagination

### B. Mengajukan Produk Unggulan Baru (UC-09)
* **Endpoint**: `POST /p3m/produk-unggulan`
* **Headers**: `Authorization: Bearer <token>` (Role: `Admin P3M`, `Super Admin`)
* **Content-Type**: `multipart/form-data` atau `application/json`
* **Body / Form-Data**:
  * `nama_produk` (string, required, max:150)
  * `deskripsi` (string, optional)
  * `dokumen_pendukung` (file pdf/doc/zip/gambar maks 10MB ATAU string link URL dokumen)
* **Response Sukses (201 Created)**: Mengembalikan row pengajuan dengan status default `Menunggu Verifikasi`.

### C. Detail Pengajuan Produk Unggulan (UC-11)
* **Endpoint**: `GET /p3m/produk-unggulan/{id}`
* **Response Sukses (200 OK)**: Data pengajuan beserta data relasi pengaju `user`.

### D. Ubah Pengajuan (UC-12)
* **Endpoint**: `PUT /p3m/produk-unggulan/{id}` atau `POST /p3m/produk-unggulan/{id}`
* **Headers**: `Authorization: Bearer <token>` (Role: `Admin P3M`, `Super Admin`)
* **Catatan**: Hanya pengajuan berstatus `Menunggu Verifikasi` atau `Revisi` yang dapat diubah.

### E. Hapus Pengajuan
* **Endpoint**: `DELETE /p3m/produk-unggulan/{id}`
* **Headers**: `Authorization: Bearer <token>` (Role: `Admin P3M`, `Super Admin`)

### F. Daftar Verifikasi Pimpinan RTPU
* **Endpoint**: `GET /pimpinan/produk-unggulan`
* **Headers**: `Authorization: Bearer <token>` (Role: `Pimpinan RTPU`, `Direktur`, `Super Admin`)
* **Query Params**: `?status=Menunggu Verifikasi`, `?search=iot`, `?per_page=10`

### G. Verifikasi Persetujuan Produk Unggulan (UC-19)
* **Endpoint**: `PATCH /pimpinan/produk-unggulan/{id}/verifikasi`
* **Headers**: `Authorization: Bearer <token>` (Role: `Pimpinan RTPU`, `Super Admin`)
* **Request Body**:
  ```json
  {
    "status_verifikasi": "Disetujui",
    "catatan_verifikasi": "Inovasi memenuhi syarat hilirisasi komersial."
  }
  ```
  *(Nilai `status_verifikasi` valid: `Disetujui`, `Ditolak`, atau `Revisi`)*.

---

## 5. TAHAP 5: MODUL MANAJEMEN PENGGUNA (UC-18)

> **Proteksi**: Seluruh endpoint prefix `/api/admin` memerlukan role **`Super Admin`**.

### A. Ambil Daftar Master Role
* **Endpoint**: `GET /admin/roles`
* **Fungsi**: Mendapatkan opsi daftar role untuk dropdown form tambah/edit user.

### B. List Pengguna Sistem
* **Endpoint**: `GET /admin/users`
* **Query Params (Opsional)**:
  * `role`: Filter role (misal: `Admin RTPU`, `Customer`, `Admin P3M`, dll)
  * `status`: Filter status (`aktif` atau `nonaktif`)
  * `search`: Cari nama, email, atau no telepon
  * `per_page`: Jumlah data per halaman

### C. Mendaftarkan Akun Pegawai / Admin Baru
* **Endpoint**: `POST /admin/users`
* **Request Body**:
  ```json
  {
    "nama_user": "Budi Santoso",
    "email": "budi.rtpu@pnjprime.com",
    "password": "password123",
    "id_role": 2,
    "no_telp": "081234567899",
    "alamat": "Depok",
    "status": "aktif"
  }
  ```

### D. Detail Pengguna
* **Endpoint**: `GET /admin/users/{id}`
* **Response**: Data profil lengkap beserta matriks izin fitur.

### E. Ubah Data Pengguna
* **Endpoint**: `PUT /admin/users/{id}`
* **Request Body**:
  ```json
  {
    "nama_user": "Budi Santoso, S.T.",
    "id_role": 2,
    "status": "aktif"
  }
  ```
  *(Password bersifat opsional. Jika diisi, password akan diganti)*.

### F. Ubah Cepat Status (Toggle Aktif / Nonaktif)
* **Endpoint**: `PATCH /admin/users/{id}/toggle-status`
* **Fungsi**: Beralih instan antara `aktif` ⇄ `nonaktif`.

### G. Hapus Pengguna
* **Endpoint**: `DELETE /admin/users/{id}`
* **Catatan**: Dilengkapi proteksi anti-hapus akun sendiri bagi Super Admin.

---

## 6. TAHAP 6: MODUL DASHBOARD & STATISTIK EKSEKUTIF (UC-20)

> **Akses**: `Direktur`, `Pimpinan RTPU`, `Admin RTPU`, `Super Admin`.

### A. Ringkasan Metrik Dashboard
* **Endpoint**: `GET /dashboard/summary`
* **Response Sukses (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "keuangan": {
        "total_pendapatan": 25000000.0,
        "total_pendapatan_fmt": "Rp 25.000.000"
      },
      "pengajuan_layanan": {
        "total": 45,
        "menunggu_verifikasi": 7,
        "disetujui": 38
      },
      "katalog": {
        "total_produk": 12,
        "total_ruangan": 8,
        "total_jasa": 15
      },
      "produk_unggulan_p3m": {
        "total": 6,
        "disetujui": 4
      },
      "customer": {
        "total_terdaftar": 120
      }
    }
  }
  ```

### B. Laporan Berkala & Grafik Tren
* **Endpoint**: `GET /dashboard/laporan-layanan`
* **Query Params**: `?tahun=2026` (default: tahun berjalan)
* **Response**: Data tren bulanan (12 bulan: total pendapatan dan volume transaksi), breakdown jenis permohonan, dan status transaksi.

### C. Aktivitas Transaksi Terbaru
* **Endpoint**: `GET /dashboard/recent-activities`
* **Response**: 5 transaksi pengajuan layanan terbaru dan 5 proposal produk unggulan terbaru.

---

## 7. TAHAP 7: SISTEM UPLOAD MEDIA (STORAGE & ASSETS)

### A. Upload Berkas (Foto / Dokumen)
* **Endpoint**: `POST /media/upload`
* **Headers**: `Authorization: Bearer <token>`, `Content-Type: multipart/form-data`
* **Form-Data**:
  * `file` (File, required, tipe: `jpg, png, webp, pdf, doc, zip`, maks 10MB)
  * `kategori` (string, opsional: `katalog`, `bukti_bayar`, `identitas`, `dokumen`, `umum`)
  * `id_produk` (integer, opsional, jika foto untuk katalog produk)
  * `id_ruangan` (integer, opsional, jika foto untuk ruangan)
  * `id_jasa` (integer, opsional, jika foto/berkas untuk jasa)
  * `status` (string, default: `aktif`)
* **Response Sukses (201 Created)**:
  ```json
  {
    "success": true,
    "message": "Berkas berhasil diunggah.",
    "data": {
      "id_media": 14,
      "url": "/storage/media/katalog/1740000000_foto-auditorium.jpg",
      "nama_file": "1740000000_foto-auditorium.jpg",
      "nama_asli": "foto-auditorium.jpg",
      "tipe_file": "jpg",
      "ukuran_kb": 250.4,
      "kategori": "katalog"
    }
  }
  ```

### B. Ambil Daftar Media Terdaftar
* **Endpoint**: `GET /media`
* **Query Params (Opsional)**: `?id_produk=1`, `?id_ruangan=2`, `?id_jasa=3`

### C. Hapus Berkas Media
* **Endpoint**: `DELETE /media/{id}`
* **Akses**: `Admin RTPU`, `Super Admin`
* **Fungsi**: Menghapus data dari tabel `media` dan menghapus fisik berkas dari disk penyimpanan.
