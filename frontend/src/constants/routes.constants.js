export const ROUTES = {
  HOME: '/',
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
  PAYMENT: '/pembayaran',
  REFUNDS: '/pengembalian-dana',

  CATALOG_MANAGEMENT: '/kelola-katalog',
  CATALOG_SUBMISSION: '/pengajuan-katalog',
  ORDER_REQUESTS: '/pengajuan-layanan',

  PRODUK_SUBMISSIONS: '/pengajuan-produk',
  PRODUK_SUBMISSION_HISTORY: '/pengajuan-produk/riwayat',

  CATALOG_SUBMISSION_LIST: '/list-pengajuan-katalog',
  CATALOG_VERIFICATION_HISTORY: '/riwayat-verifikasi-katalog',
  MONITORING: '/pemantauan',

  USER_MANAGEMENT: '/manajemen-pengguna',
  USER_CREATE: '/manajemen-pengguna/tambah-pengguna',
  USER_DETAIL: '/manajemen-pengguna/users/:id',
  USER_EDIT: '/manajemen-pengguna/users/:id/edit',
  ROLE_MANAGEMENT: '/manajemen-role',
  ACTIVITY_LOG: '/log-aktivitas',

  NOT_FOUND: '*',
};
