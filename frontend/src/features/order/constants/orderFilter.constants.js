
export const initialFilters = {
  search: '',
  category: 'all',
  type: 'all',
  status: 'all',
  jurusan: 'all',
  capacity: 'all',
  orderStatus: 'all',
  paymentStatus: 'all',
  verificationStatus: 'all',
  startDate: '',
  endDate: '',
};

export const orderStatusOptions = [
  { value: 'all', label: 'Semua Status Pesanan' },
  { value: 'pending', label: 'Menunggu Persetujuan' },
  { value: 'verifying', label: 'Verifikasi Pembayaran' },
  { value: 'approved', label: 'Disetujui / Proses' },
  { value: 'cancelled', label: 'Dibatalkan' },
  { value: 'completed', label: 'Selesai' },
];

export const paymentStatusOptions = [
  { value: 'all', label: 'Semua Status Pembayaran' },
  { value: 'waiting', label: 'Menunggu Pembayaran' },
  { value: 'verifying', label: 'Menunggu Verifikasi' },
  { value: 'paid', label: 'Lunas' },
  { value: 'failed', label: 'Gagal' },
  { value: 'expired', label: 'Kadaluarsa' },
  { value: 'none', label: 'Tanpa Pembayaran' },
];

export const verificationStatusOptions = [
  { value: 'all', label: 'Semua Status Verifikasi' },
  { value: 'verified', label: 'Terverifikasi' },
  { value: 'rejected', label: 'Ditolak' },
];

export const produkCategoryOptions = [
  { value: 'all', label: 'Semua Kategori Produk' },
  { value: 'Pakaian & Apparel', label: 'Pakaian & Apparel' },
  { value: 'Peralatan Laboratorium', label: 'Peralatan Laboratorium' },
  { value: 'Elektronik & Teknologi', label: 'Elektronik & Teknologi' },
  { value: 'Peralatan & Perkakas', label: 'Peralatan & Perkakas' },
  { value: 'ATK & Perlengkapan Kantor', label: 'ATK & Perlengkapan Kantor' },
  { value: 'Merchandise', label: 'Merchandise' },
  { value: 'Lainnya', label: 'Lainnya' },
];

export const produkTypeOptions = [
  { value: 'all', label: 'Semua Jenis Produk' },
  { value: 'sell', label: 'Dijual' },
  { value: 'rent', label: 'Disewakan' },
];

export const catalogJurusanOptions = [
  { value: 'all', label: 'Semua Jurusan' },
  { value: 'informatika', label: 'Teknik Informatika' },
  { value: 'sipil', label: 'Teknik Sipil' },
  { value: 'elektro', label: 'Teknik Elektro' },
  { value: 'mesin', label: 'Teknik Mesin' },
  { value: 'tmj', label: 'Teknik Multimedia Jaringan' },
];

export const produkStatusOptions = [
  { value: 'all', label: 'Semua Status Produk' },
  { value: 'ready', label: 'Siap Jual' },
  { value: 'warning', label: 'Stok Menipis' },
  { value: 'empty', label: 'Habis' },
];

export const ruanganTypeOptions = [
  { value: 'all', label: 'Semua Jenis Ruangan' },
  { value: 'meeting', label: 'Ruang Rapat' },
  { value: 'hall', label: 'Aula' },
];

export const roomCapacityOptions = [
  { value: 'all', label: 'Semua Kapasitas' },
  { value: '1-10', label: '1–10 Orang' },
  { value: '11-20', label: '11–20 Orang' },
  { value: '21-50', label: '21–50 Orang' },
  { value: '51+', label: 'Lebih dari 50 Orang' },
];

export const jasaCategoryOptions = [
  { value: 'all', label: 'Semua Jenis Jasa' },
  { value: 'consultation', label: 'Konsultasi' },
  { value: 'testing', label: 'Pengujian' },
];

export const categories = [
  { id: 'all', label: 'Semua' },
  { id: 'ruangan', label: 'Ruangan' },
  { id: 'produk', label: 'Produk' },
  { id: 'produk-pengujian', label: 'Produk Pengujian' },
  { id: 'jasa', label: 'Layanan Jasa' },
];

export const CATALOG_FILTERS = {
  produk: [
    {
      key: 'category',
      label: 'Kategori Produk',
      options: produkCategoryOptions,
    },
    {
      key: 'status',
      label: 'Status Produk',
      options: produkStatusOptions,
    },
    {
      key: 'jurusan',
      label: 'Jurusan',
      options: catalogJurusanOptions,
    },
    {
      key: 'type',
      label: 'Jenis Produk',
      options: produkTypeOptions,
    },
  ],

  ruangan: [
    {
      key: 'type',
      label: 'Jenis Ruangan',
      options: ruanganTypeOptions,
    },
    {
      key: 'capacity',
      label: 'Kapasitas',
      options: roomCapacityOptions,
    },
  ],

  jasa: [
    {
      key: 'jurusan',
      label: 'Jurusan',
      options: catalogJurusanOptions,
    },
    {
      key: 'type',
      label: 'Jenis Jasa',
      options: jasaCategoryOptions,
    },
  ],
};
