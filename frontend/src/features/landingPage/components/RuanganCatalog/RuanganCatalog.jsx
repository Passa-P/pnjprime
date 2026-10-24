import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import { ChevronRight } from 'lucide-react';
import RuanganCard from '@/features/ruangan/components/shared/RuanganCard/RuanganCard';
import styles from './RuanganCatalog.module.css';

const ruangan = [
  {
    id: 1,
    layananType: 'ruanganBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/ruangan-image.png',
  },
  {
    id: 2,
    layananType: 'ruanganBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/ruangan-image.png',
  },
  {
    id: 3,
    layananType: 'ruanganBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/ruangan-image.png',
  },
  {
    id: 4,
    layananType: 'ruanganBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/ruangan-image.png',
  },
  {
    id: 5,
    layananType: 'ruanganBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/ruangan-image.png',
  },
  {
    id: 6,
    layananType: 'ruanganBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/ruangan-image.png',
  },
];

export default function RuanganCatalog() {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.headerGroup}>
        <h2>Ruangan</h2>
        <p>Ruang rapat dan fasilitas pendukung kegiatan</p>
      </div>

      <div className={styles.ruanganGrid}>
        {ruangan.map((item) => (
          <RuanganCard key={item.id} item={item} />
        ))}
      </div>
      <Link to={ROUTES.RUANGAN} className={styles.linkText}>
        <span>Lihat lebih banyak</span>
        <ChevronRight size={16} strokeWidth={2} />
      </Link>
    </section>
  );
}
