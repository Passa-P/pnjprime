import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import { ChevronRight } from 'lucide-react';
import ProdukCard from '@/features/produk/components/shared/ProdukCard/ProdukCard';
import styles from './ProdukCatalog.module.css';

const produk = [
  {
    id: 1,
    layananType: 'produkOrder',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
  {
    id: 2,
    layananType: 'produkBooking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
  {
    id: 3,
    layananType: 'produkOrder',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
  {
    id: 4,
    layananType: 'produkBooking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
  {
    id: 5,
    layananType: 'produkOrder',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
  {
    id: 6,
    layananType: 'produkBooking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
];

export default function ProdukCatalog() {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.headerGroup}>
        <h2>Produk</h2>
        <p>Produk Unggulan dan Produk Disewakan</p>
      </div>

      <div className={styles.produkGrid}>
        {produk.map((item) => (
          <ProdukCard key={item.id} item={item} />
        ))}
      </div>
      <Link to={ROUTES.PRODUK_CATALOG} className={styles.linkText}>
        <span>Lihat lebih banyak</span>
        <ChevronRight size={16} strokeWidth={2} />
      </Link>
    </section>
  );
}
