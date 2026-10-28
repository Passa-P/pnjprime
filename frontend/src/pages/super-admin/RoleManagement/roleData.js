export const ACCESS_MODULES = [
  {
    category: 'AKUN',
    features: [
      { id: 'login', name: 'Login Sistem' },
      { id: 'register', name: 'Registrasi Akun' },
    ],
  },
  {
    category: 'LAYANAN',
    features: [
      { id: 'view_catalog', name: 'Lihat Katalog' },
      { id: 'apply_service', name: 'Mengajukan Layanan' },
      { id: 'verify_submission', name: 'Verifikasi Pengajuan' },
      {
        id: 'view_submission_status',
        name: 'Lihat Status Pengajuan',
        badge: 'Data Sendiri',
      },
    ],
  },
  {
    category: 'PEMBAYARAN',
    features: [
      { id: 'make_payment', name: 'Melakukan Pembayaran' },
      { id: 'verify_payment', name: 'Verifikasi Pembayaran' },
    ],
  },
  {
    category: 'KELOLA DATA',
    features: [
      { id: 'manage_products', name: 'Produk, Ruangan, Jasa' },
      { id: 'tax_settings', name: 'Pengaturan Pajak' },
    ],
  },
  {
    category: 'PRODUK UNGGULAN',
    features: [
      { id: 'submit_product', name: 'Mengajukan Produk' },
      { id: 'publish_product', name: 'Verifikasi & Terbitkan' },
    ],
  },
  {
    category: 'MONITORING',
    features: [
      { id: 'dashboard', name: 'Dashboard Utama' },
      { id: 'performance_report', name: 'Laporan Kinerja' },
    ],
  },
  {
    category: 'KELOLA PENGGUNA & PERIZINAN',
    features: [
      { id: 'user_management', name: 'Manajemen Pengguna' },
      { id: 'role_management', name: 'Manajemen Role & Perizinan Modul' },
    ],
  },
];

const ROLE_DETAILS = [
  {
    id: 'ROLE-001',
    roleCode: 'ROLE-001',
    roleName: 'Super Admin',
    description: 'Akses penuh ke seluruh sistem dan konfigurasi.',
    userCount: 12,
    status: 'active',
    updatedAt: 'Hari ini, 08:30',
  },
  {
    id: 'ROLE-002',
    roleCode: 'ROLE-002',
    roleName: 'Customer',
    description: 'Pengguna umum untuk pendaftaran dan layanan.',
    userCount: 1182,
    status: 'active',
    updatedAt: '15 Sep 2026',
  },
  {
    id: 'ROLE-003',
    roleCode: 'ROLE-003',
    roleName: 'Admin RTPU',
    description: 'Pengelolaan operasional harian unit RTPU.',
    userCount: 24,
    status: 'active',
    updatedAt: '20 Sep 2026',
  },
  {
    id: 'ROLE-004',
    roleCode: 'ROLE-004',
    roleName: 'Admin P3M',
    description:
      'Pengelolaan pengajuan katalog dan verifikasi produk unggulan.',
    userCount: 15,
    status: 'active',
    updatedAt: '17 Sep 2026',
  },
  {
    id: 'ROLE-005',
    roleCode: 'ROLE-005',
    roleName: 'Pimpinan RTPU',
    description: 'Persetujuan layanan dan monitoring aktivitas unit.',
    userCount: 8,
    status: 'active',
    updatedAt: '18 Sep 2026',
  },
  {
    id: 'ROLE-006',
    roleCode: 'ROLE-006',
    roleName: 'Direktur',
    description: 'Melihat laporan strategis dan verifikasi tingkat tinggi.',
    userCount: 3,
    status: 'active',
    updatedAt: '22 Sep 2026',
  },
];

export const INITIAL_ROLE_PERMISSIONS = {
  'ROLE-001': [
    'login',
    'register',
    'view_catalog',
    'apply_service',
    'verify_submission',
    'view_submission_status',
    'make_payment',
    'verify_payment',
    'manage_products',
    'tax_settings',
    'submit_product',
    'publish_product',
    'dashboard',
    'performance_report',
    'user_management',
    'role_management',
  ],

  'ROLE-002': [
    'login',
    'view_catalog',
    'apply_service',
    'view_submission_status',
    'make_payment',
    'submit_product',
  ],

  'ROLE-003': [
    'login',
    'view_catalog',
    'verify_submission',
    'view_submission_status',
    'verify_payment',
    'manage_products',
    'tax_settings',
    'submit_product',
  ],

  'ROLE-004': [
    'login',
    'view_catalog',
    'verify_submission',
    'view_submission_status',
    'verify_payment',
    'submit_product',
  ],

  'ROLE-005': [
    'login',
    'view_catalog',
    'verify_submission',
    'view_submission_status',
    'publish_product',
    'dashboard',
    'performance_report',
  ],

  'ROLE-006': [
    'login',
    'view_catalog',
    'view_submission_status',
    'dashboard',
    'performance_report',
  ],
};

export const MOCK_ROLES = ROLE_DETAILS.map((role) => ({
  ...role,
  permissionCount:
    role.id === 'ROLE-001'
      ? 'Full Access'
      : (INITIAL_ROLE_PERMISSIONS[role.id] || []).length,
}));
