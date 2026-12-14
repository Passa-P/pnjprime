# Panduan Menjalankan Backend PNJ PRIME Menggunakan Docker Desktop

## 1. Instalasi Docker Desktop

1. Download dan install [Docker Desktop](https://www.docker.com/products/docker-desktop/).
2. Gunakan konfigurasi WSL 2 saat instalasi.
3. Buka Docker Desktop dan tunggu sampai Docker Engine aktif.

## 2. Verifikasi Instalasi Docker

Buka CMD, kemudian jalankan:

```cmd
docker --version
```

Untuk memastikan Docker Engine sudah berjalan:

```cmd
docker info
```

Pastikan informasi Docker Engine berhasil ditampilkan tanpa error.

## 3. Masuk ke Folder Backend

Buka CMD dan arahkan ke folder backend project PNJ PRIME:

```cmd
cd /d C:\Src\pnjprime\pnjprime\backend
```

Sesuaikan lokasi folder dengan lokasi project masing-masing.

**Semua perintah Docker Compose berikut dijalankan dari folder `backend`.**

## 4. Membuat File Environment Docker

Salin file `.env` menjadi `.env.docker`:

```cmd
copy .env .env.docker
```

Buka file `.env.docker`, kemudian sesuaikan konfigurasi database PostgreSQL:

```env
DB_CONNECTION=pgsql
DB_HOST=host.docker.internal
DB_PORT=5432
DB_DATABASE=pnj_prime
DB_USERNAME=postgres
DB_PASSWORD=password_postgresql
```

Sesuaikan `DB_USERNAME` dan `DB_PASSWORD` dengan konfigurasi PostgreSQL masing-masing.

**Catatan:** `host.docker.internal` digunakan agar container Docker dapat mengakses PostgreSQL yang berjalan di komputer Windows (host).

Pastikan juga `APP_KEY` sudah terisi di `.env.docker`.

Jika belum ada, jalankan:

```cmd
php artisan key:generate --env=docker
```

## 5. Memastikan Konfigurasi Docker

Pastikan file berikut tersedia di dalam folder `backend`:

- `Dockerfile`
- `docker-compose.yml`
- `.dockerignore`
- `.env.docker`

### Dockerfile

Pastikan image PHP menggunakan versi 8.4:

```dockerfile
FROM php:8.4-apache
```

Versi PHP 8.4 diperlukan karena beberapa dependency yang terkunci di `composer.lock` membutuhkan PHP minimal 8.4.1.

Pastikan perintah terakhir Dockerfile menjalankan Apache:

```dockerfile
EXPOSE 80
CMD ["apache2-foreground"]
```

Jangan menjalankan migrasi database secara otomatis ketika container dimulai.


## 6. Build Docker Image

Pastikan Docker Desktop masih berjalan.

Jalankan:

```cmd
docker compose build
```

Proses ini akan:

1. Mengunduh image PHP 8.4 Apache jika belum tersedia.
2. Menginstal ekstensi PHP yang dibutuhkan Laravel dan PostgreSQL.
3. Menginstal dependency Composer berdasarkan `composer.lock`.
4. Menyiapkan direktori Laravel untuk dijalankan oleh Apache.
5. Membuat Docker image backend.

Tunggu sampai proses selesai dengan status `Built`.

## 7. Menjalankan Backend Laravel

Jalankan:

```cmd
docker compose up -d
```

Perintah ini menjalankan container di background.

Pastikan container aktif:

```cmd
docker compose ps
```

Container `pnjprime-laravel` seharusnya memiliki status `Up`.

## 8. Memeriksa Log Container

Untuk memastikan Apache dan Laravel berjalan:

```cmd
docker compose logs --tail=50 laravel
```

Pastikan Apache berhasil berjalan dan tidak ada error fatal.

## 9. Mengakses Backend

Backend Laravel sekarang dapat diakses melalui:

```text
http://localhost:8000
```

Contoh endpoint API katalog produk:

```text
http://localhost:8000/api/katalog/produk
```

Base URL API:

```text
http://localhost:8000/api
```

Backend sudah berjalan melalui Docker Desktop dan terhubung dengan PostgreSQL yang berada di komputer host.

---

## 10. Mematikan Docker

Jika sudah selesai menggunakan backend, masuk kembali ke folder `backend`, kemudian jalankan:

```cmd
docker compose down
```

Perintah ini menghentikan dan menghapus container serta network Compose. Docker image dan data PostgreSQL di host tidak ikut dihapus.

## 11. Menjalankan Kembali Docker

Jika ingin menggunakan backend lagi, pastikan Docker Desktop sudah aktif.

Masuk ke folder:

```cmd
cd /d C:\Src\pnjprime\pnjprime\backend
```

Kemudian jalankan:

```cmd
docker compose up -d
```

Tidak perlu menjalankan `docker compose build` lagi selama Dockerfile dan dependency tidak berubah.

Untuk memeriksa status container:

```cmd
docker compose ps
```

**Catatan:** Jika Dockerfile atau dependency Composer berubah, jalankan build ulang:

```cmd
docker compose up -d --build
```

## Ringkasan Perintah

| Kebutuhan | Perintah |
|---|---|
| Build image | `docker compose build` |
| Menjalankan backend | `docker compose up -d` |
| Melihat status container | `docker compose ps` |
| Melihat log | `docker compose logs --tail=50 laravel` |
| Menghentikan backend | `docker compose down` |
| Build ulang dan menjalankan | `docker compose up -d --build` |

**Penting:** PostgreSQL tetap berjalan di komputer masing-masing, sedangkan Laravel dijalankan melalui Docker. Setiap anggota tim tetap perlu memiliki konfigurasi `.env.docker` sendiri sesuai pengaturan PostgreSQL lokalnya.