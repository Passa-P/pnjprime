export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',

  REGISTER: '/register',
  REGISTER_SSO: '/register/sso',
  REGISTER_EXTERNAL: '/register/external',

  PRODUCT_CATALOG: '/produk',
  PRODUCT_DETAIL: '/produk/:id',
  PRODUCT_ORDER: '/produk/:id/pemesanan',

  PRODUCT_BOOKING_CATALOG: '/produk-pengujian',
  PRODUCT_BOOKING_DETAIL: '/produk-pengujian/:id',
  PRODUCT_BOOKING: '/produk-pengujian/:id/penyewaan',

  ROOM: '/ruangan',
  ROOM_DETAIL: '/ruangan/:id',
  ROOM_BOOKING: '/ruangan/:id/penyewaan',

  SERVICE: '/jasa',
  SERVICE_DETAIL: '/jasa/:id',
  SERVICE_CONSULTATION: '/jasa/:id/konsultasi',

  INFO: '/informasi',
  ABOUT: '/tentang-kami',
  SUPPORT: '/bantuan-support',

  DASHBOARD: '/dashboard',
  MY_ORDERS: '/pesanan-saya',
  PAYMENT: '/pembayaran',
  REFUNDS: '/pengembalian-dana',

  PRODUCT_MANAGEMENT: '/manajemen-produk',
  ROOM_MANAGEMENT: '/manajemen-ruangan',
  SERVICE_MANAGEMENT: '/manajemen-jasa',
  SERVICE_REQUESTS: '/pengajuan-jasa',

  PRODUCT_SUBMISSIONS: '/pengajuan-produk',
  PRODUCT_SUBMISSION_HISTORY: '/pengajuan-produk/riwayat',
  PRODUCT_MONITORING: '/monitoring-produk',

  ACCOUNT_MANAGEMENT: '/manajemen-akun',
  ROLE_MANAGEMENT: '/manajemen-role',

  NOT_FOUND: '*',
};
