import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import { ChevronRight } from 'lucide-react';
import RoomCard from '@/features/room/components/shared/RoomCard/RoomCard';
import styles from './RoomCatalog.module.css';

const rooms = [
  {
    id: 1,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 2,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 3,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 4,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 5,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 6,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
];

export default function RoomCatalog() {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.headerGroup}>
        <h2>Ruangan</h2>
        <p>Ruang rapat dan fasilitas pendukung kegiatan</p>
      </div>

      <div className={styles.roomGrid}>
        {rooms.map((item) => (
          <RoomCard key={item.id} item={item} />
        ))}
      </div>
      <Link to={ROUTES.ROOM} className={styles.linkText}>
        <span>Lihat lebih banyak</span>
        <ChevronRight size={16} strokeWidth={2} />
      </Link>
    </section>
  );
}
