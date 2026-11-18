export const MASTER_DATA_CATEGORIES = [
  { key: 'umum', label: 'Umum', badgeCount: 6 },
  { key: 'produk', label: 'Produk', badgeCount: 8 },
  { key: 'ruangan', label: 'Ruangan', badgeCount: 29 },
  { key: 'jasa', label: 'Jasa', badgeCount: 6 },
];

export const MOCK_MASTER_DATA = {
  umum: [
    {
      id: 'jurusan-unit',
      title: 'Jurusan/Unit',
      items: [
        { id: 'ju-1', name: 'TIK', status: 'active' },
        { id: 'ju-2', name: 'P3M', status: 'active' },
        { id: 'ju-3', name: 'RTPU', status: 'active' },
        { id: 'ju-4', name: 'Teknik Grafika', status: 'active' },
      ],
    },
    {
      id: 'pajak',
      title: 'Pajak',
      items: [
        { id: 'pj-1', name: 'PPN 11%', status: 'active' },
        { id: 'pj-2', name: 'Bebas PPN (0%)', status: 'active' },
      ],
    },
  ],
  produk: [
    {
      id: 'jenis-produk',
      title: 'Jenis Produk',
      items: [
        { id: 'jp-1', name: 'Peralatan & mesin', status: 'active' },
        { id: 'jp-2', name: 'Elektronika & IoT', status: 'active' },
        { id: 'jp-3', name: 'Penerbitan & Buku', status: 'active' },
        { id: 'jp-4', name: 'Alat Pengujian', status: 'active' },
        { id: 'jp-5', name: 'lainnya', status: 'active' },
        { id: 'jp-6', name: 'Pakaian & Apparel', status: 'active' },
      ],
    },
    {
      id: 'status-produk',
      title: 'Status Produk',
      items: [
        { id: 'sp-1', name: 'Pre-Order', status: 'active' },
        { id: 'sp-2', name: 'Ready Stok', status: 'active' },
      ],
    },
  ],
  ruangan: [
    {
      id: 'gedung-lokasi',
      title: 'Gedung/Lokasi',
      items: [
        { id: 'gl-1', name: 'Gedung A', status: 'active' },
        { id: 'gl-2', name: 'Gedung B', status: 'active' },
        { id: 'gl-3', name: 'Gedung C', status: 'active' },
        { id: 'gl-4', name: 'Gedung D', status: 'active' },
        { id: 'gl-5', name: 'Gedung E', status: 'active' },
        { id: 'gl-6', name: 'Gedung F', status: 'active' },
        { id: 'gl-7', name: 'Gedung H', status: 'active' },
      ],
    },
    {
      id: 'jenis-tipe-ruangan',
      title: 'Jenis/Tipe Ruangan',
      items: [
        { id: 'jtr-1', name: 'Ruang Rapat', status: 'active' },
        { id: 'jtr-2', name: 'Ruang Kelas', status: 'active' },
        { id: 'jtr-3', name: 'Laboratorium', status: 'active' },
        { id: 'jtr-4', name: 'Auditorium', status: 'active' },
        { id: 'jtr-5', name: 'Ruang Seminar', status: 'active' },
        { id: 'jtr-6', name: 'Ruang Konferensi', status: 'active' },
        { id: 'jtr-7', name: 'Ruang Workshop', status: 'active' },
        { id: 'jtr-8', name: 'Ruang Serbaguna', status: 'active' },
      ],
    },
    {
      id: 'durasi-sewa',
      title: 'Durasi Sewa',
      items: [
        { id: 'ds-1', name: '1 Jam', status: 'active' },
        { id: 'ds-2', name: '2 jam', status: 'active' },
        { id: 'ds-3', name: '3 jam', status: 'active' },
        { id: 'ds-4', name: '4 jam', status: 'active' },
        { id: 'ds-5', name: '5 jam', status: 'active' },
        { id: 'ds-6', name: '6 jam', status: 'active' },
        { id: 'ds-7', name: 'Full day (07.00-17.00)', status: 'active' },
      ],
    },
    {
      id: 'format-penataan',
      title: 'Format Penataan',
      items: [
        { id: 'fp-1', name: 'Theater', status: 'active' },
        { id: 'fp-2', name: 'Classroom', status: 'active' },
        { id: 'fp-3', name: 'U-Shape', status: 'active' },
        { id: 'fp-4', name: 'Boardroom', status: 'active' },
        { id: 'fp-5', name: 'Round Table', status: 'active' },
        { id: 'fp-6', name: 'Hollow Square', status: 'active' },
        { id: 'fp-7', name: 'Standing/Cocktail', status: 'active' },
      ],
    },
  ],
  jasa: [
    {
      id: 'jenis-jasa',
      title: 'Jenis jasa',
      items: [
        { id: 'jj-1', name: 'Fabrikasi & Manufaktur', status: 'active' },
        { id: 'jj-2', name: 'Jasa Desain & Digital', status: 'active' },
        { id: 'jj-3', name: 'Konsultasi & Pendampingan', status: 'active' },
        { id: 'jj-4', name: 'Pelatihan & Workshop', status: 'active' },
        { id: 'jj-5', name: 'Pengujian Laboratorium', status: 'active' },
        { id: 'jj-6', name: 'Uji Sertifikasi', status: 'active' },
      ],
    },
  ],
};