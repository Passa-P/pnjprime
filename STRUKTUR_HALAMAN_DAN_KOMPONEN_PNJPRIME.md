# Dokumentasi Struktur Halaman dan Komponen PNJ PRIME

Dokumentasi ini menjelaskan struktur direktori, penggunaan komponen, serta hubungan antarhalaman PNJ PRIME berdasarkan alur bisnis dan role pengguna.

# 1. CUSTOMER

Customer merupakan pengguna yang dapat melihat katalog produk unggulan, melakukan pembelian, penyewaan produk, booking ruangan, mengajukan konsultasi jasa, serta memantau transaksi.

## 1.1. Katalog Produk

### A. Katalog Pembelian (`ProdukPurchaseCatalog`)

Halaman ini menampilkan produk unggulan yang dapat dibeli oleh customer.

**Direktori halaman:**
`src/pages/produk/ProdukPurchaseCatalog/ProdukPurchaseCatalog.jsx`

**Komponen dan data yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `ProdukCatalog.jsx` | `src/features/produk/components/view/ProdukCatalog/` | Menampilkan daftar produk dalam bentuk katalog. |
| `purchaseProduk.js` | `src/features/produk/data/` | Menyediakan data produk yang dapat dibeli. |
| `filterOptions.js` | `src/constants/` | Menyediakan opsi filter melalui `PURCHASE_FILTERS`. |

Halaman `ProdukPurchaseCatalog` menggunakan komponen `ProdukCatalog` dengan data `purchaseProduk` dan filter `PURCHASE_FILTERS`.

### B. Katalog Penyewaan (`ProdukBookingCatalog`)

Halaman ini menampilkan produk pengujian yang dapat disewa oleh customer.

**Direktori halaman:**
`src/pages/produk/ProdukBookingCatalog/ProdukBookingCatalog.jsx`

**Komponen dan data yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `ProdukCatalog.jsx` | `src/features/produk/components/view/ProdukCatalog/` | Menampilkan daftar produk dalam bentuk katalog. |
| `bookingProduk.js` | `src/features/produk/data/` | Menyediakan data produk yang dapat disewa. |
| `filterOptions.js` | `src/constants/` | Menyediakan opsi filter melalui `JURUSAN_FILTERS`. |

Katalog pembelian dan penyewaan menggunakan komponen `ProdukCatalog` yang sama. Perbedaannya terletak pada sumber data dan filter yang digunakan.

## 1.2. Detail Produk (`ProdukDetail`)

Halaman ini menampilkan informasi lengkap mengenai produk yang dipilih customer. Halaman yang sama digunakan untuk produk pembelian maupun penyewaan melalui route yang berbeda.

**Direktori halaman:**
`src/pages/produk/ProdukDetail/ProdukDetail.jsx`

**Route yang digunakan:**
- `ROUTES.PRODUK_DETAIL`
- `ROUTES.PRODUK_BOOKING_DETAIL`

Kedua route tersebut menggunakan halaman `ProdukDetail` yang sama.

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `ProdukDetailSummary.jsx` | `src/features/produk/components/view/ProdukDetailSummary/` | Menampilkan informasi utama produk. |
| `ProdukDetailTabs.jsx` | `src/features/produk/components/view/ProdukDetailTabs/` | Mengatur bagian informasi detail produk. |
| `ImageGallery.jsx` | `src/components/ui/ImageGallery/` | Menampilkan kumpulan gambar produk. |
| `Calendar.jsx` | `src/components/ui/Calendar/` | Menampilkan ketersediaan tanggal produk sewa. |

Komponen `Calendar` digunakan khusus untuk produk penyewaan karena customer perlu mengetahui tanggal ketersediaan produk.

## 1.3. Transaksi Pembelian Produk (`ProdukOrder`)

Ketika customer memilih aksi pesan pada produk yang dibeli, customer diarahkan ke halaman transaksi pembelian.

**Direktori halaman:**
`src/pages/produk/ProdukOrder/ProdukOrder.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `Stepper.jsx` | `src/components/ui/Stepper/` | Menunjukkan tahapan transaksi yang sedang berlangsung. |
| `ProdukOrderSummary.jsx` | `src/features/produk/components/purchase/ProdukOrderSummary/` | Menampilkan ringkasan produk dan rincian harga. |
| `OrderStep1Form.jsx` | `src/features/produk/components/purchase/OrderStep1Form/` | Menangani pengisian data pembelian. |
| `OrderStep2Payment.jsx` | `src/features/produk/components/purchase/OrderStep2Payment/` | Menangani tahapan pembayaran. |
| `OrderStep3Success.jsx` | `src/features/produk/components/purchase/OrderStep3Success/` | Menampilkan hasil transaksi setelah berhasil. |

Halaman ini memiliki `Stepper` untuk melacak tahapan transaksi, `ProdukOrderSummary` untuk menampilkan rincian produk dan harga, serta tiga tahapan transaksi.

## 1.4. Transaksi Penyewaan Produk (`ProdukBooking`)

Ketika customer memilih aksi booking pada produk yang disewakan, customer diarahkan ke halaman transaksi penyewaan.

**Direktori halaman:**
`src/pages/produk/ProdukBooking/ProdukBooking.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `Stepper.jsx` | `src/components/ui/Stepper/` | Menunjukkan tahapan penyewaan. |
| `ProdukBookingSummary.jsx` | `src/features/produk/components/booking/ProdukBookingSummary/` | Menampilkan ringkasan produk dan biaya penyewaan. |
| `BookingStep1Form.jsx` | `src/features/produk/components/booking/BookingStep1Form/` | Menangani pengisian data penyewaan. |
| `BookingStep2Document.jsx` | `src/features/produk/components/booking/BookingStep2Document/` | Menangani dokumen persyaratan penyewaan. |
| `BookingStep3Review.jsx` | `src/features/produk/components/booking/BookingStep3Review/` | Menampilkan ringkasan dan pemeriksaan data sebelum pengajuan. |

Halaman ini memiliki `Stepper`, ringkasan penyewaan, dan tiga tahapan proses booking.

## 1.5. Katalog Ruangan (`RuanganCatalog`)

Halaman ini menampilkan daftar ruangan yang dapat digunakan atau disewa oleh customer.

**Direktori komponen:**
`src/features/ruangan/components/view/RuanganCatalog/RuanganCatalog.jsx`

Komponen ini digunakan untuk menampilkan katalog ruangan.

## 1.6. Detail Ruangan (`RuanganDetail`)

Halaman ini menampilkan informasi lengkap mengenai ruangan yang dipilih customer.

**Direktori halaman:**
`src/pages/ruangan/RuanganDetail/RuanganDetail.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `RuanganDetailSummary.jsx` | `src/features/ruangan/components/view/RuanganDetailSummary/` | Menampilkan informasi utama ruangan. |
| `RuanganDetailTabs.jsx` | `src/features/ruangan/components/view/RuanganDetailTabs/` | Mengatur bagian informasi detail ruangan. |
| `ImageGallery.jsx` | `src/components/ui/ImageGallery/` | Menampilkan kumpulan gambar ruangan. |
| `Calendar.jsx` | `src/components/ui/Calendar/` | Menampilkan ketersediaan tanggal ruangan. |

Di dalam `RuanganDetailTabs` terdapat komponen `Tabs`, `RatingStars`, dan `Calendar`.

Komponen `Calendar` digunakan untuk menandai tanggal ruangan tersedia dan tidak tersedia.

## 1.7. Booking Ruangan (`RuanganBooking`)

Halaman ini digunakan customer untuk mengajukan pemesanan ruangan.

**Direktori halaman:**
`src/pages/ruangan/RuanganBooking/RuanganBooking.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `Stepper.jsx` | `src/components/ui/Stepper/` | Menunjukkan tahapan booking. |
| `RuanganBookingSummary.jsx` | `src/features/ruangan/components/booking/RuanganBookingSummary/` | Menampilkan ringkasan ruangan dan biaya. |
| `BookingStep1Form.jsx` | `src/features/ruangan/components/booking/BookingStep1Form/` | Menangani pengisian data booking. |
| `BookingStep2Document.jsx` | `src/features/ruangan/components/booking/BookingStep2Document/` | Menangani dokumen persyaratan booking. |
| `BookingStep3Addons.jsx` | `src/features/ruangan/components/booking/BookingStep3Addons/` | Menampilkan pilihan fasilitas tambahan. |
| `BookingStep4Review.jsx` | `src/features/ruangan/components/booking/BookingStep4Review/` | Menampilkan ringkasan booking sebelum pengajuan. |

## 1.8. Katalog Jasa (`JasaCatalog`)

Halaman ini menampilkan daftar jasa yang tersedia untuk customer.

**Direktori komponen:**
`src/features/jasa/components/view/JasaCatalog/JasaCatalog.jsx`

## 1.9. Detail Jasa (`JasaDetail`)

Halaman ini menampilkan informasi lengkap mengenai jasa yang dipilih customer.

**Direktori halaman:**
`src/pages/jasa/JasaDetail/JasaDetail.jsx`

Berbeda dengan detail produk dan ruangan, halaman detail jasa tidak menggunakan tab.

## 1.10. Konsultasi Jasa (`JasaConsultation`)

Halaman ini digunakan customer untuk mengajukan konsultasi terkait jasa yang dipilih.

**Direktori halaman:**
`src/pages/jasa/JasaConsultation/JasaConsultation.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `JasaConsultationForm.jsx` | `src/features/jasa/components/consultation/JasaConsultationForm/` | Menangani pengisian formulir konsultasi. |
| `JasaConsultationSummary.jsx` | `src/features/jasa/components/consultation/JasaConsultationSummary/` | Menampilkan ringkasan pengajuan konsultasi. |

## 1.11. Dashboard Customer (`CustomerDashboard`)

Halaman utama customer yang menampilkan informasi dan ringkasan aktivitas customer.

**Direktori halaman:**
`src/pages/customer/CustomerDashboard/CustomerDashboard.jsx`

## 1.12. Daftar Pesanan (`CustomerOrders`)

Halaman ini menampilkan daftar transaksi yang dilakukan customer.

**Direktori halaman:**
`src/pages/Customer/CustomerOrders/CustomerOrders.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `StatCard.jsx` | `src/components/ui/StatCard/` | Menampilkan ringkasan statistik pesanan. |
| `Pagination.jsx` | `src/components/ui/Pagination/` | Menangani navigasi antarhalaman tabel. |
| `OrderFilterBar.jsx` | `src/features/order/components/OrderFilterBar/` | Menyediakan filter daftar pesanan. |
| `OrderTable.jsx` | `src/components/table/OrderTable/` | Menampilkan data pesanan dalam bentuk tabel. |

Tabel menggunakan data yang telah diproses oleh hook `usePagination`.

Contoh penggunaan:

`usePagination(DUMMY_ORDERS, 5)`

Angka `5` menunjukkan bahwa setiap halaman menampilkan maksimal lima data.

## 1.13. Daftar Pembayaran (`CustomerPayments`)

Halaman ini menampilkan transaksi customer yang siap dilanjutkan ke proses pembayaran.

**Direktori halaman:**
`src/pages/Customer/CustomerPayments/CustomerPayments.jsx`

Halaman ini menggunakan pola tabel yang sama dengan `CustomerOrders`, termasuk penggunaan `OrderTable` dan komponen pendukung pagination. Perbedaannya terletak pada data transaksi yang difokuskan pada status siap bayar.

---

# 2. ADMIN RTPU

Admin RTPU bertanggung jawab mengelola seluruh katalog, mengajukan item katalog, serta memproses persetujuan pengajuan layanan dari customer.

## 2.1. Pengelolaan Katalog (`CatalogManagement`)

Halaman ini digunakan untuk mengelola seluruh item katalog, baik produk, ruangan, maupun jasa.

**Direktori halaman:**
`src/pages/shared/CatalogManagement/CatalogManagement.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `ProdukCard.jsx` | `src/features/produk/components/view/ProdukCard/` | Menampilkan kartu produk. |
| `RuanganCard.jsx` | `src/features/ruangan/components/view/RuanganCard/` | Menampilkan kartu ruangan. |
| `JasaCard.jsx` | `src/features/jasa/components/view/JasaCard/` | Menampilkan kartu jasa. |
| `Pagination.jsx` | `src/components/ui/Pagination/` | Mengatur navigasi halaman katalog. |
| `usePagination.js` | `src/hooks/` | Mengatur pembagian data katalog. |
| `EditProdukModal.jsx` | `src/features/produk/components/management/EditProdukModal/` | Menampilkan modal pengeditan produk. |
| `EditRuanganModal.jsx` | `src/features/ruangan/components/management/EditRuanganModal/` | Menampilkan modal pengeditan ruangan. |
| `EditJasaModal.jsx` | `src/features/jasa/components/management/EditJasaModal/` | Menampilkan modal pengeditan jasa. |

Komponen card yang sama juga digunakan pada sisi customer. Namun, pada halaman pengelolaan katalog, properti `isAdmin` digunakan untuk menampilkan tombol aksi seperti edit dan hapus.

### Komponen di dalam Modal Pengelolaan

**A. Modal Produk (`EditProdukModal`)**

| File | Direktori | Fungsi |
|---|---|---|
| `MultiImageUploader.jsx` | `src/components/ui/MultiImageUploader/` | Mengunggah beberapa gambar produk. |
| `ProdukIdentityForm.jsx` | `src/features/produk/components/management/ProdukIdentityForm/` | Mengelola informasi identitas produk. |
| `ProdukPricingForm.jsx` | `src/features/produk/components/management/ProdukPricingForm/` | Mengelola informasi harga produk. |

**B. Modal Ruangan (`EditRuanganModal`)**

| File | Direktori | Fungsi |
|---|---|---|
| `MultiImageUploader.jsx` | `src/components/ui/MultiImageUploader/` | Mengunggah beberapa gambar ruangan. |
| `RuanganIdentityForm.jsx` | `src/features/ruangan/components/management/RuanganIdentityForm/` | Mengelola informasi identitas ruangan. |
| `RuanganPricingForm.jsx` | `src/features/ruangan/components/management/RuanganPricingForm/` | Mengelola informasi harga ruangan. |

**C. Modal Jasa (`EditJasaModal`)**

| File | Direktori | Fungsi |
|---|---|---|
| `MultiImageUploader.jsx` | `src/components/ui/MultiImageUploader/` | Mengunggah beberapa gambar jasa. |
| `JasaForm.jsx` | `src/features/jasa/components/management/JasaForm/` | Mengelola informasi jasa. |

## 2.2. Pengajuan Katalog (`CatalogSubmission`)

Halaman ini digunakan Admin RTPU untuk mengajukan produk, ruangan, atau jasa ke dalam sistem.

**Direktori halaman:**
`src/pages/shared/CatalogSubmission/CatalogSubmission.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `MultiImageUploader.jsx` | `src/components/ui/MultiImageUploader/` | Mengunggah gambar katalog. |
| `ProdukIdentityForm.jsx` | `src/features/produk/components/management/ProdukIdentityForm/` | Mengisi identitas produk. |
| `ProdukPricingForm.jsx` | `src/features/produk/components/management/ProdukPricingForm/` | Mengisi informasi harga produk. |
| `RuanganIdentityForm.jsx` | `src/features/ruangan/components/management/RuanganIdentityForm/` | Mengisi identitas ruangan. |
| `RuanganPricingForm.jsx` | `src/features/ruangan/components/management/RuanganPricingForm/` | Mengisi informasi harga ruangan. |
| `JasaForm.jsx` | `src/features/jasa/components/management/JasaForm/` | Mengisi informasi jasa. |

Jenis pengajuan dipilih melalui radio card. Formulir yang ditampilkan akan menyesuaikan jenis katalog yang dipilih, yaitu produk, ruangan, atau jasa.

## 2.3. Pengajuan Layanan (`LayananRequests`)

Halaman ini menampilkan seluruh pengajuan layanan customer, termasuk transaksi produk dan ruangan yang membutuhkan persetujuan Admin RTPU.

**Direktori halaman:**
`src/pages/admin-rtpu/LayananRequests/LayananRequests.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `OrderFilterBar.jsx` | `src/features/order/components/OrderFilterBar/` | Memfilter data pengajuan layanan. |
| `OrderTable.jsx` | `src/components/table/OrderTable/` | Menampilkan daftar pengajuan. |
| `Pagination.jsx` | `src/components/ui/Pagination/` | Mengatur navigasi antarhalaman. |

Pada tabel terdapat tombol Detail yang ditampilkan berdasarkan kondisi `row.canViewDetail`.

Ketika tombol dipilih, fungsi `onViewDetail(row)` digunakan untuk membuka halaman detail transaksi terkait.

## 2.4. Riwayat Verifikasi Layanan (`LayananVerificationHistory`)

Halaman ini menampilkan seluruh pengajuan layanan customer yang telah disetujui atau ditolak oleh Admin RTPU.

**Direktori halaman:**
`src/pages/admin-rtpu/LayananVerificationHistory/LayananVerificationHistory.jsx`

Komponen yang digunakan sama dengan halaman `LayananRequests`, yaitu:

- `OrderFilterBar`
- `OrderTable`
- `Pagination`

Perbedaannya terletak pada data yang ditampilkan. Halaman ini hanya berisi riwayat pengajuan yang telah diproses.

---

# 3. ADMIN P3M

Admin P3M memiliki fitur pengelolaan dan pengajuan katalog dengan cakupan data yang berasal dari pengajuan Admin P3M sendiri.

## 3.1. Pengelolaan Katalog (`CatalogManagement`)

Menggunakan halaman dan komponen yang sama dengan Admin RTPU.

**Direktori halaman:**
`src/pages/shared/CatalogManagement/CatalogManagement.jsx`

Perbedaannya terletak pada cakupan data. Admin P3M hanya mengelola katalog yang pernah diajukannya, sedangkan Admin RTPU mengelola keseluruhan katalog.

## 3.2. Pengajuan Katalog (`CatalogSubmission`)

Menggunakan halaman dan komponen yang sama dengan Admin RTPU.

**Direktori halaman:**
`src/pages/shared/CatalogSubmission/CatalogSubmission.jsx`

Form yang digunakan meliputi:

- `MultiImageUploader`
- `ProdukIdentityForm`
- `ProdukPricingForm`
- `RuanganIdentityForm`
- `RuanganPricingForm`
- `JasaForm`

## 3.3. Riwayat Pengajuan Katalog (`CatalogSubmissionHistory`)

Halaman ini menampilkan seluruh pengajuan katalog yang pernah dilakukan oleh Admin P3M.

**Direktori halaman:**
`src/pages/admin-p3m/CatalogSubmissionHistory/CatalogSubmissionHistory.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `CatalogSubmissionTable.jsx` | `src/features/catalogSubmissions/components/CatalogSubmissionTable/` | Menampilkan daftar pengajuan katalog dalam bentuk tabel. |

Ketika salah satu pengajuan dipilih, pengguna diarahkan ke halaman detail pengajuan.

## 3.4. Detail Pengajuan Katalog (`CatalogSubmissionDetail`)

Halaman ini menampilkan informasi lengkap dari pengajuan katalog yang dipilih.

**Direktori halaman:**
`src/pages/admin-p3m/CatalogSubmissionDetail/CatalogSubmissionDetail.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `Stepper.jsx` | `src/components/ui/Stepper/` | Menampilkan tahapan proses pengajuan. |
| `MultiImageUploader.jsx` | `src/components/ui/MultiImageUploader/` | Menampilkan gambar yang telah diunggah. |
| `ProdukIdentityForm.jsx` | `src/features/produk/components/management/ProdukIdentityForm/` | Menampilkan identitas produk. |
| `ProdukPricingForm.jsx` | `src/features/produk/components/management/ProdukPricingForm/` | Menampilkan informasi harga produk. |
| `RuanganIdentityForm.jsx` | `src/features/ruangan/components/management/RuanganIdentityForm/` | Menampilkan identitas ruangan. |
| `RuanganPricingForm.jsx` | `src/features/ruangan/components/management/RuanganPricingForm/` | Menampilkan informasi harga ruangan. |
| `JasaForm.jsx` | `src/features/jasa/components/management/JasaForm/` | Menampilkan informasi jasa. |

Komponen form menggunakan struktur yang sama dengan halaman pengajuan dan pengelolaan katalog. Namun, seluruh komponen ditampilkan dalam mode `view only`, sehingga informasi hanya dapat dilihat dan tidak dapat diubah.

---

# 4. ADMIN PENGELOLA / ADMIN JURUSAN

Admin Pengelola memiliki struktur halaman dan komponen yang sama dengan Admin P3M.

Perbedaannya terletak pada cakupan data, yaitu katalog yang menjadi tanggung jawab jurusan atau unit masing-masing.

## 4.1. Pengelolaan Katalog (`CatalogManagement`)

Menggunakan halaman dan komponen Catalog Management yang sama dengan Admin P3M.

Admin Pengelola hanya dapat mengelola katalog sesuai cakupan jurusan atau unitnya.

## 4.2. Pengajuan Katalog (`CatalogSubmission`)

Menggunakan halaman dan komponen Catalog Submission yang sama dengan Admin P3M untuk mengajukan produk, ruangan, atau jasa.

## 4.3. Riwayat Pengajuan Katalog (`CatalogSubmissionHistory`)

Menggunakan `CatalogSubmissionTable` untuk menampilkan riwayat pengajuan katalog dari jurusan atau unit terkait.

## 4.4. Detail Pengajuan Katalog (`CatalogSubmissionDetail`)

Menggunakan komponen form yang sama dengan Admin P3M dalam mode `view only`.

---

# 5. PIMPINAN RTPU

Pimpinan RTPU bertanggung jawab melakukan verifikasi terhadap pengajuan katalog yang berasal dari Admin RTPU, Admin P3M, dan Admin Pengelola.

## 5.1. Daftar Pengajuan Katalog (`CatalogSubmissionList`)

Halaman ini menampilkan seluruh pengajuan katalog dari berbagai admin yang perlu diverifikasi oleh Pimpinan RTPU.

**Direktori halaman:**
`src/pages/pimpinan-rtpu/CatalogSubmissionList/CatalogSubmissionList.jsx`

## 5.2. Detail Verifikasi Katalog (`CatalogVerificationDetail`)

Halaman ini menampilkan detail pengajuan katalog yang akan diverifikasi.

**Direktori halaman:**
`src/pages/pimpinan-rtpu/CatalogVerificationDetail/CatalogVerificationDetail.jsx`

Pimpinan RTPU dapat melakukan dua tindakan:

- Menyetujui pengajuan katalog.
- Menolak pengajuan katalog.

## 5.3. Riwayat Verifikasi Katalog (`CatalogVerificationHistory`)

Halaman ini menampilkan seluruh pengajuan katalog yang telah melalui proses verifikasi, baik yang disetujui maupun ditolak.

**Direktori halaman:**
`src/pages/pimpinan-rtpu/CatalogVerificationHistory/CatalogVerificationHistory.jsx`

## 5.4. Monitoring (`Monitoring`)

Halaman Monitoring digunakan untuk memantau seluruh pengajuan layanan beserta status prosesnya.

**Direktori halaman:**
`src/pages/direktur/Monitoring/Monitoring.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `OrderTable.jsx` | `src/components/table/OrderTable/` | Menampilkan seluruh pengajuan layanan dan statusnya. |

---

# 6. DIREKTUR

## 6.1. Monitoring (`Monitoring`)

Halaman Monitoring digunakan Direktur untuk memantau seluruh pengajuan layanan beserta status prosesnya.

**Direktori halaman:**
`src/pages/direktur/Monitoring/Monitoring.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `OrderTable.jsx` | `src/components/table/OrderTable/` | Menampilkan seluruh pengajuan layanan dan statusnya. |

Direktur hanya memiliki akses monitoring. Direktur tidak melakukan tindakan persetujuan atau penolakan pengajuan layanan.

---

# 7. SUPER ADMIN

Super Admin bertanggung jawab terhadap pengelolaan pengguna, role, hak akses, serta pemantauan aktivitas sistem.

## 7.1. Dashboard (`SuperAdminDashboard`)

Halaman utama Super Admin menampilkan ringkasan informasi sistem.

**Direktori halaman:**
`src/pages/super-admin/SuperAdminDashboard/SuperAdminDashboard.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `StatCard.jsx` | `src/components/ui/StatCard/` | Menampilkan ringkasan statistik sistem. |
| `RoleDistributionChart.jsx` | `src/features/dashboard/components/RoleDistributionChart/` | Menampilkan distribusi pengguna berdasarkan role. |
| `SuperAdminShortcut.jsx` | `src/features/dashboard/components/SuperAdminShortcut/` | Menyediakan akses cepat ke fitur pengelolaan. |
| `RecentUsersTable.jsx` | `src/features/dashboard/components/RecentUsersTable/` | Menampilkan pengguna terbaru. |
| `RecentActivityFeed.jsx` | `src/features/dashboard/components/RecentActivityFeed/` | Menampilkan aktivitas terbaru pengguna. |

## 7.2. Manajemen Pengguna (`UserManagement`)

Halaman ini menampilkan seluruh pengguna yang terdaftar dalam sistem.

**Direktori halaman:**
`src/pages/super-admin/UserManagement/UserManagement.jsx`

Ketika salah satu pengguna dipilih, Super Admin dapat membuka halaman detail pengguna.

### A. Detail Pengguna (`UserDetail`)

**Direktori halaman:**
`src/pages/super-admin/UserDetail/UserDetail.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `UserPersonalInfoCard.jsx` | `src/features/user/components/UserPersonalInfoCard/` | Menampilkan informasi pribadi pengguna. |
| `UserAccountInfoCard.jsx` | `src/features/user/components/UserAccountInfoCard/` | Menampilkan informasi akun pengguna. |
| `UserExternalInfoCard.jsx` | `src/features/user/components/UserExternalInfoCard/` | Menampilkan informasi tambahan pengguna eksternal. |
| `UserDocumentsCard.jsx` | `src/features/user/components/UserDocumentsCard/` | Menampilkan dokumen pengguna eksternal. |
| `UserActivityTable.jsx` | `src/features/user/components/UserActivityTable/` | Menampilkan riwayat aktivitas pengguna. |
| `UserAccessRightsCard.jsx` | `src/features/user/components/UserAccessRightsCard/` | Menampilkan hak akses pengguna. |

Untuk pengguna eksternal, informasi eksternal dan dokumen ditampilkan sebagai informasi tambahan. Civitas PNJ tidak memerlukan bagian tersebut.

### B. Tambah Pengguna (`UserCreate`)

**Direktori halaman:**
`src/pages/super-admin/UserCreate/UserCreate.jsx`

**Komponen form:**

| File | Direktori | Fungsi |
|---|---|---|
| `UserPersonalInfoForm.jsx` | `src/features/user/components/UserPersonalInfoForm/` | Menangani pengisian informasi pribadi pengguna. |
| `UserAccountInfoForm.jsx` | `src/features/user/components/UserAccountInfoForm/` | Menangani pengisian informasi akun pengguna. |

### C. Edit Pengguna (`UserEdit`)

Halaman ini digunakan untuk mengubah informasi pengguna yang telah terdaftar.

Menggunakan komponen form yang sama dengan halaman `UserCreate`, yaitu:

- `UserPersonalInfoForm`
- `UserAccountInfoForm`

## 7.3. Manajemen Role (`RoleManagement`)

Halaman ini digunakan untuk mengelola role dan konfigurasi hak akses setiap role.

**Direktori halaman:**
`src/pages/super-admin/RoleManagement/RoleManagement.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `RoleTable.jsx` | `src/features/role/components/RoleTable/` | Menampilkan seluruh role yang tersedia. |
| `AccessConfigTable.jsx` | `src/features/role/components/AccessConfigTable/` | Mengatur hak akses setiap role terhadap modul dan fitur sistem. |

`RoleTable` digunakan untuk melihat daftar role, sedangkan `AccessConfigTable` digunakan untuk mengatur fitur dan modul yang dapat diakses oleh setiap role.

### A. Tambah Role (`RoleCreate`)

**Direktori halaman:**
`src/pages/super-admin/RoleCreate/RoleCreate.jsx`

**Komponen form:**

| File | Direktori | Fungsi |
|---|---|---|
| `RoleInfoForm.jsx` | `src/features/role/components/RoleInfoForm/` | Menangani informasi dasar role. |
| `RoleAccessBaseForm.jsx` | `src/features/role/components/RoleAccessBaseForm/` | Menangani konfigurasi hak akses awal role. |

### B. Edit Role (`RoleEdit`)

Halaman ini digunakan untuk mengubah informasi dan konfigurasi hak akses role.

Menggunakan komponen form yang sama dengan halaman `RoleCreate`, yaitu:

- `RoleInfoForm`
- `RoleAccessBaseForm`

## 7.4. Activity Logs (`ActivityLogs`)

Halaman ini menampilkan riwayat aktivitas pengguna dalam sistem.

**Direktori halaman:**
`src/pages/super-admin/ActivityLogs/ActivityLogs.jsx`

Data aktivitas ditampilkan dalam bentuk tabel.

---

# 8. SHARED PAGES

Shared Pages merupakan halaman yang digunakan bersama oleh beberapa role.

## 8.1. Profile Page (`ProfilePage`)

Halaman ini menampilkan informasi profil dan aktivitas pengguna.

**Direktori halaman:**
`src/pages/shared/ProfilePage/ProfilePage.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `ProfileInfoSection.jsx` | `src/features/profile/components/view/ProfileInfoSection/` | Menampilkan informasi profil pengguna. |
| `ProfileActivitySection.jsx` | `src/features/profile/components/view/ProfileActivitySection/` | Menampilkan aktivitas pengguna. |
| `ProfileExternalInfoSection.jsx` | `src/features/profile/components/view/ProfileExternalInfoSection/` | Menampilkan informasi tambahan pengguna eksternal. |
| `UserDocumentsCard.jsx` | `src/features/profile/components/view/UserDocumentsCard/` | Menampilkan dokumen pengguna. |
| `UploadDocumentForm.jsx` | `src/features/profile/components/view/UploadDocumentForm/` | Menangani upload dokumen. |

Untuk pengguna eksternal, seluruh bagian informasi tambahan, dokumen, dan upload ditampilkan.

Sementara itu, civitas PNJ tidak menampilkan `ProfileExternalInfoSection`, `UserDocumentsCard`, dan `UploadDocumentForm`.

## 8.2. Edit Profile (`ProfileEditPage`)

Halaman ini digunakan pengguna untuk mengubah informasi profil dan password.

**Direktori halaman:**
`src/pages/shared/ProfileEditPage/ProfileEditPage.jsx`

**Komponen yang digunakan:**

| File | Direktori | Fungsi |
|---|---|---|
| `ProfileInfoForm.jsx` | `src/features/profile/components/management/ProfileInfoForm/` | Mengubah informasi profil pengguna. |
| `ProfilePasswordForm.jsx` | `src/features/profile/components/management/ProfilePasswordForm/` | Mengubah password pengguna. |
| `ProfileExternalInfoForm.jsx` | `src/features/profile/components/management/ProfileExternalInfoForm/` | Mengubah informasi tambahan pengguna eksternal. |

`ProfileExternalInfoForm` hanya ditampilkan untuk pengguna eksternal.

---

# 9. SHARED TRANSACTION DETAIL

Halaman detail transaksi digunakan bersama oleh beberapa role. Halaman ini mencakup detail pembelian produk, penyewaan produk, dan booking ruangan.

Meskipun halaman detail digunakan bersama, tombol aksi dan informasi status menyesuaikan role pengguna serta kondisi transaksi.

## 9.1. Perbedaan Aksi Berdasarkan Role

| Role | Kondisi | Tampilan atau Aksi |
|---|---|---|
| Customer | Transaksi aktif | Tombol Batalkan Pesanan dan Cek Pesanan. |
| Customer | Sedang membatalkan | Tombol Kembali dan Konfirmasi Pembatalan. |
| Customer | Transaksi dibatalkan | Tombol Kembali. |
| Admin RTPU | Status pending | Tombol Tolak Pesanan dan Setujui Pesanan. |
| Admin RTPU | Status approved | Badge Pesanan Disetujui. |
| Direktur | Status pending | Badge Menunggu Persetujuan Admin RTPU. |
| Direktur | Status approved | Badge Pesanan Disetujui Admin RTPU. |

## 9.2. Conditional Rendering

Pengaturan tombol dan badge menggunakan conditional rendering berdasarkan beberapa kondisi:

- Role pengguna (`isAdmin`, `isDirektur`, dan customer).
- Status transaksi (`pending`, `approved`, atau `cancelled`).
- Kondisi pembatalan (`isCanceling`).

Dengan demikian, satu halaman detail dapat digunakan oleh beberapa role tanpa perlu membuat halaman terpisah untuk setiap role.

Pola ini juga diterapkan pada halaman detail transaksi produk, penyewaan produk, dan booking ruangan.