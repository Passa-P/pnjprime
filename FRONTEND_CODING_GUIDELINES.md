# Frontend Coding Guidelines

**Project:** PNJ PRIME  
**Scope:** Frontend Development

## 1. General Rules

- Gunakan bahasa Inggris untuk penamaan variabel, fungsi, komponen, dan file.
- Gunakan format dan gaya penulisan kode secara konsisten.
- Hindari duplikasi kode (*code duplication*).
- Tulis kode yang mudah dibaca, dipahami, dan dipelihara.
- Hindari penggunaan kode atau variabel yang tidak diperlukan.
- Gunakan komentar hanya jika diperlukan untuk menjelaskan logika yang kompleks.

## 2. Naming Convention

Gunakan aturan penamaan berikut untuk menjaga konsistensi kode.

| Elemen | Aturan | Contoh |
|---|---|---|
| Component | PascalCase | `ProductCard` |
| Variable | camelCase | `productName` |
| Function | camelCase | `handleSubmit` |
| Constant | UPPER_SNAKE_CASE | `MAX_ITEMS` |
| CSS Module class | camelCase | `productCard` |
| Component file | PascalCase | `ProductCard.jsx` |
| Utility file | camelCase | `formatRupiah.js` |
| Custom Hook | camelCase dengan awalan `use` | `useAuth.js` |
| Context | PascalCase | `AuthContext` |

## 3. JavaScript / React Convention

- Gunakan `const` sebagai deklarasi variabel secara default.
- Gunakan `let` apabila nilai variabel perlu diubah.
- Hindari penggunaan `var`.
- Gunakan Functional Components untuk membuat komponen React.
- Gunakan React Hooks sesuai kebutuhan.
- Gunakan destructuring untuk mengakses properti objek atau props jika membuat kode lebih mudah dibaca.
- Pisahkan logic yang dapat digunakan kembali ke dalam custom hooks atau utility functions.
- Hindari penggunaan nested conditional yang terlalu kompleks.
- Gunakan early return jika dapat membuat alur logika lebih sederhana.

## 4. Folder Structure

Tempatkan file sesuai dengan tanggung jawab dan fungsinya berdasarkan struktur folder frontend PNJ PRIME.

| Folder | Fungsi |
|---|---|
| `assets/` | Menyimpan aset statis seperti gambar dan ilustrasi. |
| `components/` | Menyimpan reusable UI components dan komponen layout. |
| `constants/` | Menyimpan konstanta umum yang digunakan di berbagai bagian aplikasi. |
| `contexts/` | Menyimpan React Context dan Provider untuk pengelolaan shared state. |
| `features/` | Mengelompokkan komponen, data, hooks, constants, dan logic berdasarkan fitur aplikasi. |
| `hooks/` | Menyimpan custom React Hooks yang digunakan bersama oleh beberapa bagian aplikasi. |
| `layout/` | Menyimpan layout utama aplikasi, seperti LandingLayout, MainLayout, dan PortalLayout. |
| `pages/` | Menyimpan komponen halaman aplikasi yang digunakan dalam routing. |
| `routes/` | Menyimpan konfigurasi routing dan proteksi akses halaman. |
| `utils/` | Menyimpan utility functions, formatter, dan helper logic. |

### Ketentuan Tambahan

- Gunakan `components/ui/` untuk reusable UI components seperti Button, Input, Card, dan komponen sejenisnya.
- Gunakan `components/layout/` untuk komponen antarmuka yang berkaitan dengan layout, seperti Header, Footer, dan Sidebar.
- Gunakan `features/` untuk mengelompokkan kode berdasarkan domain atau fitur aplikasi.
- Tempatkan komponen khusus suatu fitur di dalam folder `features/[nama-fitur]/components/`.
- Gunakan subfolder `shared/` untuk komponen yang digunakan bersama oleh beberapa bagian dalam satu fitur.
- Gunakan subfolder `data/` untuk menyimpan data statis atau mock data yang berkaitan dengan fitur tersebut.
- Gunakan subfolder `constants/` untuk konstanta khusus suatu fitur.
- Gunakan subfolder `hooks/` untuk custom hooks khusus suatu fitur.
- Tempatkan utility functions berdasarkan tanggung jawabnya. Gunakan subfolder jika terdapat beberapa kelompok utility yang berbeda.
- Hindari menempatkan file yang tidak berkaitan dalam satu folder.

## 5. Import & Export Convention

- Kelompokkan import berdasarkan jenisnya.
- Tempatkan import external libraries sebelum internal imports.
- Gunakan alias `@/` untuk mengakses file dari dalam folder `src`.
- Gunakan default export untuk komponen utama.
- Gunakan named export untuk fungsi atau konstanta yang perlu diekspor bersama dengan beberapa fungsi lainnya.
- Hindari import yang tidak digunakan.

Contoh:

```jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Button from '@/components/ui/Button/Button';
import { formatRupiah } from '@/utils/formatters/currencyFormatter';
```

## 6. Component Convention

- Buat komponen berdasarkan tanggung jawab dan fungsinya.
- Gunakan reusable components untuk elemen UI yang digunakan berulang kali.
- Pisahkan komponen yang memiliki tanggung jawab berbeda jika membuat kode lebih mudah dipelihara.
- Gunakan props untuk mengirimkan data atau konfigurasi ke komponen.
- Hindari membuat komponen terlalu besar dengan terlalu banyak tanggung jawab.
- Gunakan default export untuk komponen utama.
- Tempatkan file CSS Module bersama komponen terkait.

Contoh struktur komponen:

```text
Button/
├── Button.jsx
└── Button.module.css
```

## 7. Styling Convention

- Gunakan CSS Modules untuk styling komponen.
- Hindari penggunaan global CSS untuk styling yang hanya berlaku pada satu komponen.
- Gunakan camelCase untuk penamaan class CSS Module.
- Gunakan kembali CSS variables untuk warna, spacing, dan properti desain yang bersifat konsisten.
- Hindari duplikasi deklarasi styling.
- Gunakan nama class yang deskriptif dan menggambarkan fungsi atau elemen yang ditargetkan.
- Hindari penggunaan inline styles kecuali diperlukan untuk nilai yang dinamis.

Contoh:

```css
.productCard {
  display: flex;
  gap: 16px;
}

.productName {
  font-size: 16px;
}
```

## 8. State Management Convention

- Gunakan `useState` untuk mengelola state yang hanya dibutuhkan oleh satu komponen.
- Gunakan React Context untuk state yang perlu diakses oleh beberapa komponen.
- Hindari memindahkan state ke level global jika tidak diperlukan.
- Tempatkan state pada komponen terdekat yang membutuhkan akses terhadap state tersebut.
- Pisahkan pengelolaan state dari komponen UI apabila kompleksitasnya sudah meningkat.
- Hindari menyimpan data yang sebenarnya dapat diperoleh dari state lain tanpa kebutuhan khusus.

## 9. Git Convention

Gunakan format commit yang konsisten dengan Conventional Commits.

Format:

```text
<type>: <description>
```

Jenis commit yang digunakan:

| Type | Keterangan |
|---|---|
| `feat` | Menambahkan fitur baru. |
| `fix` | Memperbaiki bug. |
| `refactor` | Mengubah struktur kode tanpa mengubah fungsionalitas. |
| `style` | Mengubah formatting atau styling tanpa mengubah logic. |
| `docs` | Mengubah atau menambahkan dokumentasi. |
| `chore` | Perubahan konfigurasi atau pemeliharaan project. |

Contoh:

```bash
feat: add product management page
fix: resolve login redirect issue
refactor: simplify product form logic
style: update product card layout
docs: add frontend coding guidelines
chore: update project dependencies
```

---

**Note:** These guidelines serve as the coding standards for PNJ PRIME frontend development. All frontend developers are expected to follow these conventions to maintain code consistency, readability, and maintainability.