# Coding Guidelines Laravel

Panduan ini dipakai bersama oleh seluruh anggota tim agar kode konsisten, mudah dibaca, dan mudah di-review. Versi awal, silakan direvisi sesuai kebutuhan proyek.

## Daftar Isi

1. [Prinsip Umum](#1-prinsip-umum)
2. [Penamaan](#2-penamaan)
3. [Struktur Proyek](#3-struktur-proyek)
4. [Controller](#4-controller)
5. [Validasi](#5-validasi)
6. [Eloquent dan Database](#6-eloquent-dan-database)
7. [Migration dan Seeder](#7-migration-dan-seeder)
8. [Routing](#8-routing)
9. [Blade dan Frontend](#9-blade-dan-frontend)
10. [Keamanan](#10-keamanan)
11. [Konfigurasi](#11-konfigurasi)
12. [Testing](#12-testing)
13. [Komentar dan Dokumentasi](#13-komentar-dan-dokumentasi)
14. [Alur Git](#14-alur-git)
15. [Checklist Sebelum Pull Request](#15-checklist-sebelum-pull-request)

## 1. Prinsip Umum

- Ikuti standar **PSR-12** dan konvensi resmi Laravel.
- Tulis kode yang mudah dibaca dulu, baru dioptimasi bila perlu.
- Satu class / method punya satu tanggung jawab (Single Responsibility).
- Jangan menulis logika yang sama dua kali (DRY), tetapi jangan membuat abstraksi sebelum benar-benar dibutuhkan.
- Gunakan **Laravel Pint** untuk merapikan kode: `./vendor/bin/pint`.

## 2. Penamaan

| Elemen | Aturan | Contoh |
|---|---|---|
| Class, Model | PascalCase, singular | `Activity`, `LpjReport` |
| Controller | PascalCase + `Controller` | `ActivityController` |
| Method, variabel | camelCase | `getActiveActivities()` |
| Tabel database | snake_case, plural | `activities`, `lpj_reports` |
| Kolom database | snake_case | `created_by`, `start_date` |
| Foreign key | `model_id` singular | `activity_id` |
| Route name | dot notation, lowercase | `activities.index` |
| File Blade | kebab-case | `activity-detail.blade.php` |
| Konstanta | UPPER_SNAKE_CASE | `STATUS_APPROVED` |
| Form Request | Aksi + Model + `Request` | `StoreActivityRequest` |

## 3. Struktur Proyek

- **Controller** hanya menerima request, memanggil logika, dan mengembalikan response. Jaga agar tetap tipis.
- **Form Request** untuk validasi (`app/Http/Requests`).
- **Service class** (`app/Services`) untuk logika bisnis yang kompleks atau dipakai di banyak tempat.
- **Model** berisi relasi, scope, accessor/mutator, dan casting. Hindari logika bisnis yang berat di model.
- **Policy** untuk otorisasi (`app/Policies`).
- **Resource** (`app/Http/Resources`) bila membuat API.

## 4. Controller

- Gunakan resource controller bila memungkinkan: `index, create, store, show, edit, update, destroy`.
- Maksimal sekitar 7 method standar per controller; bila lebih, pecah menjadi controller baru.
- Jangan validasi langsung di controller, pindahkan ke Form Request.

```php
public function store(StoreActivityRequest $request)
{
    $activity = $this->activityService->create($request->validated());

    return redirect()
        ->route('activities.show', $activity)
        ->with('success', 'Kegiatan berhasil dibuat.');
}
```

## 5. Validasi

- Selalu gunakan `$request->validated()`, jangan `$request->all()`.
- Tulis pesan error dalam bahasa Indonesia melalui `lang/id/validation.php` atau method `messages()`.

## 6. Eloquent dan Database

- Gunakan Eloquent dan relasi, hindari query mentah kecuali benar-benar perlu.
- Cegah **N+1 query** dengan eager loading: `Activity::with('creator', 'lpj')->get()`.
- Gunakan `$fillable` pada model, jangan `$guarded = []`.
- Gunakan **scope** untuk query yang sering diulang: `scopeActive()`.
- Gunakan **pagination** untuk data yang banyak, bukan `all()`.
- Gunakan transaksi untuk operasi yang mengubah banyak tabel: `DB::transaction(...)`.

## 7. Migration dan Seeder

- Satu migration untuk satu perubahan; jangan mengedit migration yang sudah di-merge ke branch utama, buat migration baru.
- Selalu isi method `down()` agar bisa di-rollback.
- Beri foreign key constraint dan index pada kolom yang sering dicari.
- Data awal dan data dummy dibuat lewat Seeder dan Factory.

## 8. Routing

- Kelompokkan route dengan `Route::middleware()->group()` dan `prefix()`.
- Beri nama pada setiap route dan gunakan `route('nama')` di view, jangan URL hardcode.
- Gunakan route model binding: `Route::get('/activities/{activity}', ...)`.

## 9. Blade dan Frontend

- Gunakan `{{ }}` (otomatis di-escape). Pakai `{!! !!}` hanya untuk konten yang sudah pasti aman.
- Pecah tampilan berulang menjadi **component** atau **partial**.
- Gunakan layout dan `@extends` / `@section` atau Blade component agar tidak menyalin struktur HTML.
- Jangan menaruh query atau logika bisnis di dalam Blade.

## 10. Keamanan

- Jangan commit file `.env`; sediakan `.env.example`.
- Selalu sertakan `@csrf` pada form.
- Lindungi route dengan middleware (`auth`, role) dan otorisasi lewat Policy / Gate.
- Validasi dan batasi upload file (tipe, ukuran), simpan di `storage`, bukan di `public` secara langsung.
- Hindari `DB::raw` dengan input pengguna; gunakan parameter binding.

## 11. Konfigurasi

- Akses `env()` hanya di file `config/`; di tempat lain pakai `config('nama.key')`.
- Pesan teks yang tampil ke pengguna sebaiknya lewat file bahasa bila aplikasi perlu multi-bahasa.

## 12. Testing

- Tulis **Feature test** untuk alur utama (login, CRUD, otorisasi) dan **Unit test** untuk logika di Service.
- Gunakan `RefreshDatabase` dan Factory.
- Jalankan `php artisan test` sebelum membuat Pull Request.

## 13. Komentar dan Dokumentasi

- Komentar menjelaskan **kenapa**, bukan **apa** yang dilakukan kode.
- Gunakan type hint dan return type pada method.
- Perbarui `README.md` bila ada langkah instalasi atau konfigurasi baru.

## 14. Alur Git

- Branch dibuat dari `main` / `develop` dengan format: `fitur/nama-fitur`, `perbaikan/nama-bug`.
- Commit kecil dan jelas, contoh: `feat: tambah form pengajuan kegiatan`, `fix: perbaiki validasi tanggal`.
- `git pull` sebelum mulai kerja dan sebelum push untuk meminimalkan konflik.
- Ajukan **Pull Request** dan minta review minimal satu anggota sebelum merge.
- Jangan push langsung ke branch `main`.


