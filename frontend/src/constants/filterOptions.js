export const JURUSAN_FILTERS = [
  { id: 'Admin RTPU', label: 'Admin RTPU' },
  { id: 'Teknik Mesin', label: 'Teknik Mesin' },
  { id: 'Teknik Elektro', label: 'Teknik Elektro' },
  { id: 'Teknik Sipil', label: 'Teknik Sipil' },
  { id: 'Teknik Informatika dan Komputer', label: 'Teknik Informatika dan Komputer' },
  { id: 'Teknik Grafika dan Penerbitan', label: 'Teknik Grafika dan Penerbitan' },
  { id: 'Akuntansi', label: 'Akuntansi' },
  { id: 'Administrasi Niaga', label: 'Administrasi Niaga' },
];

export const RUANGAN_FILTERS = [
  // Kapasitas
  { id: 'kapasitas-10-50', label: '10–50 Orang' },
  { id: 'kapasitas-51-100', label: '51–100 Orang' },
  { id: 'kapasitas-101-plus', label: 'Di atas 100 Orang' },

  // Jenis Ruangan
  { id: 'Ruang Seminar', label: 'Ruang Seminar' },
  { id: 'Studio', label: 'Studio' },
  { id: 'Laboratorium Praktikum', label: 'Laboratorium Praktikum' },
  { id: 'Ruang Rapat VIP', label: 'Ruang Rapat VIP' },
  { id: 'Laboratorium Komputer', label: 'Laboratorium Komputer' },
  { id: 'Auditorium & Hall', label: 'Auditorium & Hall' },
];

export const PURCHASE_FILTERS = [
  { id: 'ready', label: 'Ready' },
  { id: 'pre_order', label: 'Pre-Order' },
  ...JURUSAN_FILTERS,
];

export const JASA_FILTERS = [
  // Jenis Jasa
  { id: 'Pengujian Laboratorium', label: 'Pengujian Laboratorium' },
  { id: 'Pelatihan & Workshop', label: 'Pelatihan & Workshop' },
];
