export const JURUSAN_FILTERS = [
  { id: 'informatika', label: 'Teknik Informatika' },
  { id: 'sipil', label: 'Teknik Sipil' },
  { id: 'elektro', label: 'Teknik Elektro' },
  { id: 'mesin', label: 'Teknik Mesin' },
  { id: 'tmj', label: 'Teknik Multimedia Jaringan' },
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