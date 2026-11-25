import produkImg from '@/assets/images/produk-image.png';
import ruanganImg from '@/assets/images/ruangan-image.png';

export const MOCK_SOLD_CATALOG = [
  {
    id: '1',
    noProduk: 'BRG-2026-0081',
    title: 'Flipper Zero',
    category: 'produk',
    image: produkImg,
    publishedDate: '29 Sep 2026',
    soldCount: 9,
    sourceCatalog: 'TIK',
  },
  {
    id: '2',
    noProduk: 'BRG-2026-0082',
    title: 'Flipper Zero',
    category: 'produk',
    image: produkImg,
    publishedDate: '29 Sep 2026',
    soldCount: 12,
    sourceCatalog: 'P3M',
  },
  {
    id: '3',
    noProduk: 'BKG-2026-0081',
    title: 'Flipper Zero',
    category: 'jasa',
    image: produkImg,
    publishedDate: '29 Sep 2026',
    soldCount: 7,
    sourceCatalog: 'RTPU',
  },
  {
    id: '4',
    noProduk: 'BKG-2026-0082',
    title: 'Nama Ruang',
    category: 'ruangan',
    image: ruanganImg,
    publishedDate: '29 Sep 2026',
    soldCount: 17,
    sourceCatalog: 'Teknik Grafika',
  },
];
