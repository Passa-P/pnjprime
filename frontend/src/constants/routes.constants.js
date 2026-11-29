export const ROUTES = {
  HOME: '/',
  PROFILE: '/profile',
  PROFILE_EDIT: '/profile/edit',
  LOGIN: '/login',
  REGISTER: '/register',
  REGISTER_SSO: '/register/sso',
  REGISTER_EXTERNAL: '/register/external',

  PRODUK_CATALOG: '/produk',
  PRODUK_DETAIL: '/produk/:id',
  PRODUK_ORDER: '/produk/:id/pemesanan',

  PRODUK_BOOKING_CATALOG: '/produk-pengujian',
  PRODUK_BOOKING_DETAIL: '/produk-pengujian/:id',
  PRODUK_BOOKING: '/produk-pengujian/:id/penyewaan',

  RUANGAN: '/ruangan',
  RUANGAN_DETAIL: '/ruangan/:id',
  RUANGAN_BOOKING: '/ruangan/:id/penyewaan',

  JASA: '/jasa',
  JASA_DETAIL: '/jasa/:id',
  JASA_CONSULTATION: '/jasa/:id/konsultasi',

  INFO: '/informasi',
  ABOUT: '/tentang-kami',
  SUPPORT: '/bantuan-support',

  DASHBOARD: '/dashboard',
  MY_ORDERS: '/pesanan-saya',
  INVOICE: '/pesanan-saya/:id/invoice',
  PAYMENT: '/pembayaran',
  REFUNDS: '/pengembalian-dana',

  CATALOG_MANAGEMENT: '/manajemen-katalog',
  CATALOG_SUBMISSION: '/manajemen-katalog/pengajuan',
  LAYANAN_REQUESTS: '/pengajuan-layanan',
  LAYANAN_VERIFICATION_HISTORY: '/pengajuan-layanan/verifikasi/riwayat',

  CATALOG_SUBMISSION_HISTORY: '/pengajuan-katalog/riwayat',
  CATALOG_SUBMISSION_DETAIL: '/pengajuan-katalog/riwayat/:id',
  SOLD_CATALOG: '/katalog-terjual',

  CATALOG_SUBMISSION_LIST: '/pengajuan-katalog',
  CATALOG_VERIFICATION_HISTORY: '/pengajuan-katalog/verifikasi/riwayat',
  CATALOG_VERIFICATION_DETAIL: '/pengajuan-katalog/verifikasi/:id',
  MONITORING: '/pengajuan-layanan/pemantauan',

  USER_MANAGEMENT: '/manajemen-pengguna',
  USER_CREATE: '/manajemen-pengguna/tambah-pengguna',
  USER_DETAIL: '/manajemen-pengguna/users/:id',
  USER_EDIT: '/manajemen-pengguna/edit/:id',
  ROLE_MANAGEMENT: '/manajemen-role',
  ROLE_CREATE: '/manajemen-role/tambah-role',
  ROLE_EDIT: '/manajemen-role/edit/:id',
  ACTIVITY_LOG: '/log-aktivitas',
  MASTER_DATA: '/master-data',

  NOT_FOUND: '*',
};
