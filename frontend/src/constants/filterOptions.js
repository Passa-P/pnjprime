export const JURUSAN_FILTERS = [
  { id: 'informatika', label: 'Teknik Informatika' },
  { id: 'sipil', label: 'Teknik Sipil' },
  { id: 'elektro', label: 'Teknik Elektro' },
  { id: 'mesin', label: 'Teknik Mesin' },
  { id: 'tmj', label: 'Teknik Multimedia Jaringan' },
];

export const RUANGAN_FILTERS = [
  // Jenis Ruangan
  { id: 'jenis-ruangan-1', label: 'Jenis Ruangan 1' },
  { id: 'jenis-ruangan-2', label: 'Jenis Ruangan 2' },
  { id: 'jenis-ruangan-3', label: 'Jenis Ruangan 3' },

  // Kapasitas
  { id: 'kapasitas-10-50', label: '10–50 Orang' },
  { id: 'kapasitas-51-100', label: '51–100 Orang' },
  { id: 'kapasitas-101-plus', label: 'Di atas 100 Orang' },
];

export const PURCHASE_FILTERS = [
  ...JURUSAN_FILTERS,
  { id: 'ready', label: 'Ready' },
  { id: 'pre_order', label: 'Pre-Order' },
];

export const JASA_FILTERS = [
  // Jenis Jasa
  { id: 'pengujian', label: 'Pengujian' },
  { id: 'konsultasi', label: 'Konsultasi' },

  // Status Jasa
  { id: 'active', label: 'Aktif' },
  { id: 'inactive', label: 'Nonaktif' },
];
