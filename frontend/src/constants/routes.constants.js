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

  PRODUK_RUANGAN_MANAGEMENT: '/manajemen-produk-ruangan',
  JASA_MANAGEMENT: '/manajemen-jasa',
  ORDER_REQUESTS: '/pengajuan-layanan',

  PRODUK_SUBMISSIONS: '/pengajuan-produk',
  PRODUK_SUBMISSION_HISTORY: '/pengajuan-produk/riwayat',
  PRODUK_MONITORING: '/monitoring-produk',

  ACCOUNT_MANAGEMENT: '/manajemen-akun',
  ROLE_MANAGEMENT: '/manajemen-role',

  NOT_FOUND: '*',
};
