import produkImg from '@/assets/images/produk-image.png';
import ruanganImg from '@/assets/images/ruangan-image.png';

export const MOCK_CATALOG_VERIFICATION = [
  {
    id: 1,
    noProduk: 'BRG-2026-0081',
    title: 'Flipper Zero',
    image: produkImg,
    category: 'produk',
    submissionDate: '29 Sep 2026',
    status: 'process',
  },
  {
    id: 2,
    noProduk: 'BRG-2026-0081',
    title: 'Flipper Zero',
    image: produkImg,
    category: 'produk',
    submissionDate: '29 Sep 2026',
    status: 'verified',
  },
  {
    id: 3,
    noProduk: 'BKG-2026-0081',
    title: 'Nama Ruang',
    image: ruanganImg,
    category: 'ruangan',
    submissionDate: '29 Sep 2026',
    status: 'rejected',
  },
  {
    id: 4,
    noProduk: 'BKG-2026-0081',
    title: 'Nama Ruang',
    image: ruanganImg,
    category: 'ruangan',
    submissionDate: '29 Sep 2026',
    status: 'verified',
  },
];