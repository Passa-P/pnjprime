# PNJPrime
### Integrated Research Product, Service, and Room Booking Platform

Platform digital terintegrasi untuk pengelolaan produk unggulan hasil penelitian dosen, layanan, dan peminjaman ruangan di lingkungan Politeknik Negeri Jakarta (PNJ).

---

## Daftar Isi

- [Tentang Proyek](#-tentang-proyek)
- [Fitur Unggulan](#-fitur-unggulan)
- [Demo & Screenshot](#-demo--screenshot)
- [Teknologi](#️-teknologi)
- [Arsitektur Sistem](#-arsitektur-sistem)
- [Instalasi & Setup](#️-instalasi--setup)
- [Penggunaan](#-penggunaan)
- [API Documentation](#-api-documentation)
- [Database Schema](#-database-schema)
- [Testing](#-testing)
- [Tim Developer](#-tim-developer)
- [Lisensi](#-lisensi)

---

## Tentang Proyek

### Latar Belakang

Politeknik Negeri Jakarta memiliki berbagai produk unggulan hasil penelitian dosen, layanan, serta fasilitas ruangan yang dapat dimanfaatkan oleh masyarakat umum maupun mitra institusi.

Namun, pengelolaan informasi produk, layanan, peminjaman ruangan, pengajuan, dan transaksi membutuhkan sistem yang terintegrasi agar proses administrasi dan pelayanan dapat berjalan lebih efektif.

### Solusi yang Ditawarkan

PNJPrime merupakan platform digital terintegrasi yang menyediakan satu sistem untuk mengelola dan mengakses berbagai layanan di lingkungan PNJ.

Melalui platform ini, pengguna dapat:

1. **Explore Products** — Melihat dan memperoleh produk unggulan hasil penelitian dosen.
2. **Access Services** — Melihat dan mengajukan berbagai layanan yang tersedia.
3. **Room Booking** — Melakukan pengajuan peminjaman ruangan.
4. **Integrated Payment** — Mengelola proses pembayaran atas transaksi atau layanan yang diajukan.
5. **Application Monitoring** — Memantau status pengajuan dan proses layanan.
6. **Transaction History** — Melihat riwayat aktivitas dan transaksi pengguna.

### Tujuan Proyek

- Mengintegrasikan pengelolaan produk, jasa, dan peminjaman ruangan.
- Mempermudah masyarakat dan mitra dalam mengakses layanan PNJ.
- Meningkatkan efisiensi proses administrasi dan pengelolaan layanan.
- Menyediakan sistem pemantauan dan pelaporan yang terintegrasi.
- Mendukung digitalisasi pengelolaan layanan di lingkungan PNJ.

### Target Pengguna

Platform PNJPrime dirancang untuk beberapa kategori pengguna dengan hak akses yang berbeda:

- Customer (masyarakat umum dan mitra).
- Admin RTPU.
- Admin Pengelola.
- Pimpinan RTPU.
- Direktur.
- Super Admin.

---

## Fitur Unggulan

### Fitur Utama

| Fitur | Deskripsi |
|---|---|
| Authentication & Authorization | Login, registrasi, dan pengelolaan hak akses pengguna berdasarkan role. |
| Product Management | Pengelolaan produk unggulan hasil penelitian dosen. |
| Service Management | Pengelolaan informasi dan layanan yang tersedia. |
| Room Management | Pengelolaan informasi dan ketersediaan ruangan. |
| Service Application | Pengajuan layanan oleh Customer. |
| Application Verification | Admin RTPU dapat menerima atau menolak pengajuan Customer. |
| Product Submission | Admin Pengelola dapat mengajukan produk kepada Pimpinan RTPU untuk diverifikasi. |
| Payment Management | Pengelolaan pembayaran transaksi. |
| History | Menampilkan riwayat aktivitas berdasarkan hak akses pengguna. |
| Monitoring | Memantau aktivitas, pengajuan, dan proses layanan. |
| User Management | Super Admin mengelola akun dan hak akses pengguna. |

### Hak Akses Pengguna

| Role | Hak Akses |
|---|---|
| Customer | Melihat produk, layanan, ruangan, melakukan pengajuan, pembayaran, dan melihat riwayat. |
| Admin RTPU | Mengelola produk, jasa, ruangan, serta memverifikasi pengajuan layanan. |
| Admin Pengelola| Mengajukan produk unggulan hasil penelitian kepada Pimpinan RTPU. |
| Pimpinan RTPU | Memverifikasi pengajuan produk dari Admin Pengelola. |
| Direktur | Melihat dan memantau informasi serta aktivitas sistem. |
| Super Admin | Mengelola pengguna dan hak akses sistem. |

---

## Demo & Screenshot

### Live Demo

| Platform | Link |
|---|---|
| Website | Coming Soon |
| Backend API | Coming Soon |
| API Documentation | Coming Soon |

### Screenshot Aplikasi

Dokumentasi tampilan aplikasi akan ditambahkan setelah implementasi antarmuka selesai.

- Landing Page
- Login & Registration
- Customer Dashboard
- Product Catalog
- Service Catalog
- Room Booking
- Payment
- Admin Dashboard
- Management Dashboard
- Monitoring Dashboard

---

## Teknologi

### Tech Stack

#### Frontend

- Framework: React.js
- Build Tool: Vite
- Language: JavaScript
- Styling: CSS
- API Integration: REST API

#### Backend

- Language: PHP
- Framework: Laravel
- Architecture: RESTful API
- ORM: Eloquent

#### Database

- Database Management System: MySQL
- Database Design: Entity Relationship Diagram (ERD)

#### Development Tools

- Code Editor: Visual Studio Code
- Version Control: Git & GitHub
- Local Development Environment: XAMPP / Laragon
- API Testing: Postman

---

## Arsitektur Sistem

PNJPrime menggunakan arsitektur terpisah antara frontend dan backend.

```text
              PNJPrime Application
                       |
          +------------+------------+
          |                         |
     FRONTEND                   BACKEND
     React + Vite                Laravel
          |                         |
          |      REST API           |
          +-------------------------+
                       |
                  DATABASE
                    MySQL
```

### System Components

| Komponen | Fungsi |
|---|---|
| Frontend | Menampilkan antarmuka dan interaksi pengguna. |
| Backend | Menangani business logic, autentikasi, validasi, dan pemrosesan data. |
| REST API | Menghubungkan frontend dengan backend. |
| Database | Menyimpan data pengguna, produk, jasa, ruangan, pengajuan, dan transaksi. |

### Database Schema

Struktur database dirancang berdasarkan kebutuhan sistem dan hasil pemodelan ERD.

Entitas utama meliputi:

- User
- Role
- Fitur
- Hak Akses
- Produk
- Jasa
- Ruangan
- Media
- Pengajuan
- Pembayaran
- Riwayat

*Detail tabel, atribut, dan relasi mengikuti implementasi database terbaru.*

---

## Instalasi & Setup

### Prerequisites

Pastikan perangkat telah memiliki:

- PHP
- Composer
- Node.js dan npm
- MySQL
- Git
- XAMPP atau Laragon

### 1. Clone Repository

```bash
git clone https://github.com/Passa-P/pnjprime.git
cd pnjprime
```

### 2. Setup Backend (Laravel)

```bash
cd backend
composer install
```

Salin file konfigurasi:

```bash
cp .env.example .env
```

Untuk Windows:

```bash
copy .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

Konfigurasikan database pada file `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=pnjprime
DB_USERNAME=root
DB_PASSWORD=
```

Jalankan migration:

```bash
php artisan migrate
```

Jalankan backend:

```bash
php artisan serve
```

Backend berjalan pada:

`http://127.0.0.1:8000`

### 3. Setup Frontend (React + Vite)

Buka terminal baru:

```bash
cd frontend
npm install
npm run dev
```

Frontend berjalan pada alamat yang ditampilkan oleh Vite, biasanya:

`http://localhost:5173`

---

## Penggunaan

### Customer

1. Melakukan registrasi atau login.
2. Mengakses katalog produk, jasa, dan ruangan.
3. Memilih produk atau layanan yang dibutuhkan.
4. Melakukan pengajuan atau pemesanan.
5. Melakukan pembayaran apabila diperlukan.
6. Memantau status pengajuan.
7. Melihat riwayat transaksi dan aktivitas.

### Admin RTPU

1. Login menggunakan akun Admin RTPU.
2. Mengakses dashboard administrasi.
3. Mengelola produk, jasa, dan ruangan.
4. Melakukan verifikasi pengajuan layanan.
5. Menerima atau menolak pengajuan Customer.
6. Memantau data dan aktivitas layanan.

### Admin Pengelola

1. Login menggunakan akun Admin Pengelola.
2. Mengakses fitur pengajuan produk.
3. Mengirimkan usulan produk unggulan hasil penelitian dosen.
4. Memantau status pengajuan produk.

### Pimpinan RTPU

1. Login menggunakan akun Pimpinan RTPU.
2. Melihat pengajuan produk dari Admin Pengelola.
3. Melakukan pemeriksaan dan verifikasi pengajuan.

### Direktur

1. Login menggunakan akun Direktur.
2. Mengakses dashboard monitoring.
3. Melihat informasi dan aktivitas sistem.

### Super Admin

1. Login menggunakan akun Super Admin.
2. Mengakses manajemen pengguna.
3. Mengelola akun pengguna.
4. Mengatur hak akses sesuai kebutuhan sistem.

---

## API Documentation

Dokumentasi API akan disesuaikan dengan implementasi endpoint Laravel.

### Base URL

```text
Development:
http://127.0.0.1:8000/api
```

### API Modules

- Authentication
- User Management
- Role & Permission
- Product Management
- Service Management
- Room Management
- Application Management
- Payment Management
- History
- Monitoring

*Daftar endpoint, HTTP methods, request, dan response akan ditambahkan berdasarkan routes/api.php.*

---

## Testing

Pengujian sistem dilakukan untuk memastikan setiap fitur berjalan sesuai kebutuhan.

Jenis pengujian yang direncanakan:

- Functional Testing
- API Testing
- Authentication Testing
- Authorization Testing
- Database Testing
- Integration Testing
- User Acceptance Testing (UAT)

---

## Tim Developer

| Nama | Peran | GitHub |
|---|---|---|
| Passa Panggalang | System Analyst/Backend | [@Passa-P](https://github.com/Passa-P) |
| Anjani Friday | Team Leader/Backend | [@anjani-tls](https://github.com/anjani-tls) |
| Nazmi Yaqzan Azahra | Frontend/System Testing | [@nazmiyaaz](https://github.com/nazmiyaaz) |
| Putra Nugraha | UI/UX | [@putrangr](https://github.com/putrangr) |
| Fadhil Islamirisha | Frontend | [@fadhil0114](https://github.com/fadhil0114) |


---

## Lisensi

Informasi lisensi proyek akan ditentukan sesuai ketentuan pengembangan dan kepemilikan proyek PNJPrime.
