import produkImg from '@/assets/images/produk-image.png';
import ruanganImg from '@/assets/images/ruangan-image.png';
import jasaImg from '@/assets/images/jasa-image.png';

// Data identitas, spesifikasi, dan harga produk.
const produkForm = {
  category: 'featured',
  name: 'Flipper Zero',
  sku: 'PRD-2026-0081',
  type: 'elektronik',
  department: 'teknik_informatika_komputer',
  description:
    'Perangkat multifungsi portabel untuk pengujian keamanan perangkat elektronik dan sistem komunikasi nirkabel.',
  specification:
    'Frekuensi Sub-GHz, RFID 125 kHz, NFC 13.56 MHz, Infrared Transceiver, GPIO Interface.',
  status: 'ready',
  poDuration: '7',
  sellPrice: '550000',
  cogs: '350000',
  stock: '50',
  alertStock: '10',
  rentPrice: '150000',
  rentDuration: '1',
};

const testingProdukForm = {
  ...produkForm,
  category: 'testing',
  name: 'Flipper Zero Testing Kit',
  sku: 'PRD-2026-0082',
  sellPrice: '0',
  rentPrice: '150000',
  rentDuration: '1',
  stock: '10',
  alertStock: '2',
};

// Data identitas dan harga ruangan.
const ruanganForm = {
  name: 'Ruang Rapat Utama',
  code: 'ROOM-2026-0081',
  location: 'gedung_a',
  type: 'meeting_room',
  layout: 'boardroom',
  capacity: '20',
  description:
    'Ruangan rapat dengan fasilitas presentasi dan kapasitas hingga 20 orang. Cocok untuk rapat koordinasi, diskusi, dan pertemuan resmi.',
  publicRate: '550000',
  internalRate: '350000',
  duration: 'fullDay',
};

const facilities = [
  { id: 1, name: 'Monitor', price: '50000', qty: 1, checked: true },
  {
    id: 2,
    name: 'Proyektor & Layar',
    price: '100000',
    qty: 1,
    checked: true,
  },
  {
    id: 3,
    name: 'Sistem Audio (Mic & Speaker)',
    price: '75000',
    qty: 1,
    checked: true,
  },
  { id: 4, name: 'Tim Teknisi', price: '150000', qty: 1, checked: false },
  { id: 5, name: 'Snack', price: '25000', qty: 20, checked: false },
];

// Data identitas dan harga jasa.
const jasaForm = {
  name: 'Pengujian Kualitas Material',
  type: 'pengujian',
  department: 'teknik_sipil',
  isActive: true,
  description:
    'Layanan pengujian kualitas dan karakteristik material untuk mendukung kebutuhan penelitian, pendidikan, dan industri.',
  baseRate: '750000',
};

// Factory untuk membuat data pengajuan dengan struktur seragam.
const createSubmission = ({
  id,
  noProduk,
  title,
  image,
  images,
  category,
  submissionType,
  submissionDate,
  status,
  formData,
  rejectionReason = '',
}) => ({
  id,
  noProduk,
  title,
  image,
  images,
  category,
  submissionType,
  submissionDate,
  status,
  rejectionReason,
  formData,
});

export const MOCK_CATALOG_SUBMISSIONS = [
  // ==========================================
  // PRODUK UNGGULAN
  // ==========================================
  ...[
    ['process', 1, '29 Sep 2026'],
    ['verified', 2, '28 Sep 2026'],
    ['rejected', 3, '27 Sep 2026'],
  ].map(([status, id, date]) =>
    createSubmission({
      id,
      noProduk: `BRG-2026-00${80 + id}`,
      title: 'Flipper Zero',
      image: produkImg,
      images: [produkImg, produkImg, produkImg],
      category: 'produk',
      submissionType: 'featured',
      submissionDate: date,
      status,
      formData: {
        produkForm: { ...produkForm },
      },
      rejectionReason:
        status === 'rejected'
          ? 'Dokumen spesifikasi produk belum memenuhi persyaratan verifikasi. Mohon lengkapi informasi teknis produk.'
          : '',
    })
  ),

  // ==========================================
  // PRODUK PENGUJIAN
  // ==========================================
  ...[
    ['process', 4, '26 Sep 2026'],
    ['verified', 5, '25 Sep 2026'],
    ['rejected', 6, '24 Sep 2026'],
  ].map(([status, id, date]) =>
    createSubmission({
      id,
      noProduk: `BRG-2026-00${80 + id}`,
      title: 'Flipper Zero Testing Kit',
      image: produkImg,
      images: [produkImg, produkImg],
      category: 'produk',
      submissionType: 'testing',
      submissionDate: date,
      status,
      formData: {
        produkForm: { ...testingProdukForm },
      },
      rejectionReason:
        status === 'rejected'
          ? 'Informasi kelayakan dan ketentuan penyewaan produk belum lengkap.'
          : '',
    })
  ),

  // ==========================================
  // RUANGAN
  // ==========================================
  ...[
    ['process', 7, '23 Sep 2026'],
    ['verified', 8, '22 Sep 2026'],
    ['rejected', 9, '21 Sep 2026'],
  ].map(([status, id, date]) =>
    createSubmission({
      id,
      noProduk: `BKG-2026-00${80 + id}`,
      title: 'Ruang Rapat Utama',
      image: ruanganImg,
      images: [ruanganImg, ruanganImg, ruanganImg],
      category: 'ruangan',
      submissionType: 'room',
      submissionDate: date,
      status,
      formData: {
        ruanganForm: { ...ruanganForm },
        facilities: facilities.map((item) => ({ ...item })),
      },
      rejectionReason:
        status === 'rejected'
          ? 'Informasi fasilitas dan kapasitas ruangan perlu diperbaiki sebelum dapat diverifikasi.'
          : '',
    })
  ),

  // ==========================================
  // LAYANAN JASA
  // ==========================================
  ...[
    ['process', 10, '20 Sep 2026'],
    ['verified', 11, '19 Sep 2026'],
    ['rejected', 12, '18 Sep 2026'],
  ].map(([status, id, date]) =>
    createSubmission({
      id,
      noProduk: `JSA-2026-00${80 + id}`,
      title: 'Pengujian Kualitas Material',
      image: jasaImg,
      images: [jasaImg, jasaImg],
      category: 'jasa',
      submissionType: 'service',
      submissionDate: date,
      status,
      formData: {
        jasaForm: { ...jasaForm },
      },
      rejectionReason:
        status === 'rejected'
          ? 'Rincian tarif dasar dan deskripsi pelayanan jasa belum sesuai dengan ketentuan pengajuan.'
          : '',
    })
  ),
];
