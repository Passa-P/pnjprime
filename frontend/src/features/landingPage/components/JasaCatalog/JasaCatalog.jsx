import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import { ChevronRight } from 'lucide-react';
import JasaCard from '@/features/jasa/components/shared/JasaCard/JasaCard';
import styles from './JasaCatalog.module.css';

const jasa = [
  {
    id: 1,
    layananType: 'jasa',
    type: 'Jenis Jasa',
    status: 'Aktif',
    name: 'Nama Jasa',
    category: 'Jenis Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/jasa-image.png',
  },
  {
    id: 2,
    layananType: 'jasa',
    type: 'Jenis Jasa',
    status: 'Aktif',
    name: 'Nama Jasa',
    category: 'Jenis Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/jasa-image.png',
  },
  {
    id: 3,
    layananType: 'jasa',
    type: 'Jenis Jasa',
    status: 'Aktif',
    name: 'Nama Jasa',
    category: 'Jenis Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/jasa-image.png',
  },
  {
    id: 4,
    layananType: 'jasa',
    type: 'Jenis Jasa',
    status: 'Aktif',
    name: 'Nama Jasa',
    category: 'Jenis Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/jasa-image.png',
  },
  {
    id: 5,
    layananType: 'jasa',
    type: 'Jenis Jasa',
    status: 'Aktif',
    name: 'Nama Jasa',
    category: 'Jenis Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/jasa-image.png',
  },
  {
    id: 6,
    layananType: 'jasa',
    type: 'Jenis Jasa',
    status: 'Aktif',
    name: 'Nama Jasa',
    category: 'Jenis Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/jasa-image.png',
  },
];

export default function JasaCatalog() {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.headerGroup}>
        <h2>Pelayanan Jasa</h2>
        <p>Produk Unggulan dan Produk Disewakan</p>
      </div>

      <div className={styles.jasaGrid}>
        {jasa.map((item) => (
          <JasaCard key={item.id} item={item} />
        ))}
      </div>
      <Link to={ROUTES.JASA} className={styles.linkText}>
        <span>Lihat lebih banyak</span>
        <ChevronRight size={16} strokeWidth={2} />
      </Link>
    </section>
  );
}
