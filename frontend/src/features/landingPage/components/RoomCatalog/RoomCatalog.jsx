import { Building2, UserGroup, ChevronRight } from 'lucide-react';
import Card from '@/components/ui/Card/Card';
import styles from './RoomCatalog.module.css';

const rooms = [
  {
    id: 1,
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
          <Card key={item.id} variant="default" className={styles.roomCard}>
            {/* Image & Badges */}
            <div className={styles.imageWrapper}>
              <img
                src={item.image}
                alt={item.name}
                className={styles.roomImage}
              />
              <div className={styles.badgeWrapper}>
                <span className={styles.badgeType}>{item.type}</span>
              </div>
            </div>

            {/* Room Info */}
            <div className={styles.roomInfo}>
              <h3>{item.name}</h3>

              <div className={styles.metaRow}>
                <Building2 size={14} className={styles.metaIcon} />
                <span>{item.category}</span>
              </div>

              <div className={styles.metaRow}>
                <UserGroup size={14} className={styles.metaIcon} />
                <span>{item.capacity}</span>
              </div>

              {/* Price & Orders */}
              <div className={styles.priceRow}>
                <span className="price">{item.price}</span>
                <span className={styles.orders}>{item.orders}</span>
              </div>

              {/* Description */}
              <p className={styles.description}>{item.description}</p>
            </div>
          </Card>
        ))}
      </div>
      <div className={styles.linkText}>
        <span>Lihat lebih banyak</span>
        <ChevronRight size={16} strokeWidth={2} />
      </div>
    </section>
  );
}
