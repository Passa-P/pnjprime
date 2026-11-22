import { ROUTES } from '@/constants/routes.constants';
import { ROLES } from '@/features/auth/constants/roles.constants';

export const DASHBOARD_INFO = {
  [ROLES.CUSTOMER]: {
    title: 'Dashboard',
    subtitle: 'Selamat datang di PNJ PRIME',
  },
  [ROLES.SUPER_ADMIN]: {
    title: 'Dashboard Super Admin',
    subtitle: 'Selamat datang kembali, lihat ringkasan sistem hari ini',
  },
};

export const CATALOG_SUBMISSION_INFO = {
  [ROLES.ADMIN_RTPU]: {
    title: 'Pengajuan  Katalog Produk / Ruangan / Jasa',
    subtitle: 'Ajukan katalog terbaru',
  },
  [ROLES.ADMIN_P3M]: {
    title: 'Dashboard dan Pengajuan Katalog',
    subtitle: 'Ajukan katalog terbaru',
  },
};

export const PAGE_INFO = [
  {
    path: ROUTES.PROFILE,
    title: 'Profile Settings',
    subtitle: 'Informasi lengkap data Anda',
  },
  {
    path: ROUTES.PROFILE_EDIT,
    title: 'Edit Profile',
    subtitle: 'Kelola informasi profil Anda',
    showBackButton: true,
  },
  {
    path: ROUTES.MY_ORDERS,
    title: 'Pesanan Saya & Riwayat Pesanan',
    subtitle: 'Lihat dan kelola semua pesanan yang telah Anda buat',
  },
  {
    path: ROUTES.PAYMENT,
    title: 'Pembayaran & Tagihan',
    subtitle: 'Kelola dan selesaikan semua tagihan pembayaran',
  },
  {
    path: ROUTES.REFUNDS,
    title: 'Pengembalian Dana',
    subtitle: 'Pantau status pengajuan pengembalian dana',
  },
  {
    path: ROUTES.CATALOG_MANAGEMENT,
    title: 'Daftar Semua Katalog',
    subtitle: 'Lihat dan kelola semua katalog',
  },
  {
    path: ROUTES.LAYANAN_REQUESTS,
    title: 'List Pengajuan Layanan (Katalog)',
    subtitle: 'Verifikasi semua pengajuan layanan',
  },
  {
    path: ROUTES.LAYANAN_VERIFICATION_HISTORY,
    title: 'Riwayat Verifikasi Pengajuan Layanan (Katalog)',
    subtitle: 'Lihat semua riwayat verifikasi pengajuan layanan',
  },
  {
    path: ROUTES.CATALOG_SUBMISSION_HISTORY,
    title: 'Riwayat Pengajuan Katalog',
    subtitle: 'Lihat riwayat semua pengajuan katalog',
  },
  {
    path: ROUTES.CATALOG_SUBMISSION_LIST,
    title: 'List Pengajuan Katalog',
    subtitle: 'Daftar pengajuan katalog, produk, dan jasa',
  },
  {
    path: ROUTES.CATALOG_VERIFICATION_HISTORY,
    title: 'Riwayat Verifikasi Katalog',
    subtitle:
      'Daftar riwayat verifikasi pengajuan katalog produk, ruangan, jasa',
  },
  {
    path: ROUTES.SOLD_CATALOG,
    title: 'Katalog Terjual',
    subtitle:
      'Lihat semua katalog yang terjual',
  },
  {
    path: ROUTES.MONITORING,
    title: 'Pemantauan Riwayat Produk',
    subtitle: 'Pantau dan kelola semua produk dan ruangan',
  },
  {
    path: ROUTES.USER_MANAGEMENT,
    title: 'Manajemen Pengguna',
    subtitle: 'Lihat & kelola pengguna',
  },
  {
    path: ROUTES.USER_CREATE,
    title: 'Tambah Pengguna Baru',
    breadcrumb: [
      { label: 'Manajemen Pengguna', path: ROUTES.USER_MANAGEMENT },
      { label: 'Tambah Pengguna' },
    ],
  },
  {
    path: ROUTES.USER_DETAIL,
    title: 'Detail Pengguna',
    breadcrumb: [
      { label: 'Manajemen Pengguna', path: ROUTES.USER_MANAGEMENT },
      { label: 'Detail Pengguna' },
    ],
  },
  {
    path: ROUTES.USER_EDIT,
    title: 'Edit Pengguna',
    breadcrumb: [
      { label: 'Manajemen Pengguna', path: ROUTES.USER_MANAGEMENT },
      { label: 'Edit Pengguna' },
    ],
  },
  {
    path: ROUTES.ROLE_MANAGEMENT,
    title: 'Manajemen Role',
    subtitle: 'Lihat, tambah & kelola role & hak akses',
  },
  {
    path: ROUTES.ROLE_CREATE,
    title: 'Tambah Role Baru',
    breadcrumb: [
      { label: 'Manajemen Role', path: ROUTES.ROLE_MANAGEMENT },
      { label: 'Tambah Role' },
    ],
  },
  {
    path: ROUTES.ROLE_EDIT,
    title: 'Edit Role',
    breadcrumb: [
      { label: 'Manajemen Role', path: ROUTES.ROLE_MANAGEMENT },
      { label: 'Edit Role' },
    ],
  },
  {
    path: ROUTES.ACTIVITY_LOG,
    title: 'Log Aktivitas',
    subtitle: 'Lihat semua aktivitas',
  },
  {
    path: ROUTES.MASTER_DATA,
    title: 'Master Data',
    subtitle: 'Kelola pilihan dropdown untuk katalog produk, ruangan, dan jasa.',
  },
];
