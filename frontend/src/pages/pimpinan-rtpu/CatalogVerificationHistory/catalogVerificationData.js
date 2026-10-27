import produkImg from '@/assets/images/produk-image.png';
import ruanganImg from '@/assets/images/ruangan-image.png';

import { MOCK_CATALOG_SUBMISSIONS } from '@/pages/admin-p3m/CatalogSubmissionHistory/catalogSubmissionData';

// Menggunakan data lengkap pengajuan katalog.
// ID 1–10 digunakan untuk halaman riwayat verifikasi.
export const MOCK_CATALOG_VERIFICATION =
  MOCK_CATALOG_SUBMISSIONS.filter((item) => item.id <= 12);

// export const MOCK_CATALOG_VERIFICATION = [
//   {
//     id: 1,
//     noProduk: 'BRG-2026-0081',
//     title: 'Flipper Zero',
//     image: produkImg,
//     category: 'produk',
//     submissionDate: '29 Sep 2026',
//     status: 'process',
//   },
//   {
//     id: 2,
//     noProduk: 'BRG-2026-0081',
//     title: 'Flipper Zero',
//     image: produkImg,
//     category: 'produk',
//     submissionDate: '29 Sep 2026',
//     status: 'verified',
//   },
//   {
//     id: 3,
//     noProduk: 'BKG-2026-0081',
//     title: 'Nama Ruang',
//     image: ruanganImg,
//     category: 'ruangan',
//     submissionDate: '29 Sep 2026',
//     status: 'rejected',
//   },
//   {
//     id: 4,
//     noProduk: 'BKG-2026-0081',
//     title: 'Nama Ruang',
//     image: ruanganImg,
//     category: 'ruangan',
//     submissionDate: '29 Sep 2026',
//     status: 'verified',
//   },
//   {
//     id: 5,
//     noProduk: 'BRG-2026-0081',
//     title: 'Flipper Zero',
//     image: produkImg,
//     category: 'produk',
//     submissionDate: '29 Sep 2026',
//     status: 'process',
//   },
//   {
//     id: 6,
//     noProduk: 'BRG-2026-0081',
//     title: 'Flipper Zero',
//     image: produkImg,
//     category: 'produk',
//     submissionDate: '29 Sep 2026',
//     status: 'verified',
//   },
//   {
//     id: 7,
//     noProduk: 'BKG-2026-0081',
//     title: 'Nama Ruang',
//     image: ruanganImg,
//     category: 'ruangan',
//     submissionDate: '29 Sep 2026',
//     status: 'rejected',
//   },
//   {
//     id: 8,
//     noProduk: 'BKG-2026-0081',
//     title: 'Nama Ruang',
//     image: ruanganImg,
//     category: 'ruangan',
//     submissionDate: '29 Sep 2026',
//     status: 'verified',
//   },
//   {
//     id: 9,
//     noProduk: 'BRG-2026-0081',
//     title: 'Flipper Zero',
//     image: produkImg,
//     category: 'produk',
//     submissionDate: '29 Sep 2026',
//     status: 'process',
//   },
//   {
//     id: 10,
//     noProduk: 'BKG-2026-0081',
//     title: 'Nama Ruang',
//     image: ruanganImg,
//     category: 'ruangan',
//     submissionDate: '29 Sep 2026',
//     status: 'verified',
//   },
// ];
