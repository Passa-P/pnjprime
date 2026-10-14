import { useNavigate } from 'react-router-dom';
import {
  Building2,
  PackageSearch,
  Bookmark,
  FlaskConical,
  History,
} from 'lucide-react';
import Card from '@/components/ui/Card/Card';
import { ROUTES } from '@/constants/routes.constants';
import styles from './ServiceShortcut.module.css';

const SERVICES = [
  {
    id: 'room',
    title: 'Sewa Ruangan',
    description: 'Booking ruangan untuk kegiatan',
    icon: Building2,
    route: ROUTES.ROOM,
  },
  {
    id: 'product',
    title: 'Produk',
    description: 'Cari dan temukan produk',
    icon: PackageSearch,
    route: ROUTES.PRODUCT_CATALOG,
  },
  {
    id: 'service',
    title: 'Pelayanan Jasa',
    description: 'Lihat layanan jasa',
    icon: Bookmark,
    route: ROUTES.SERVICE,
  },
  {
    id: 'testing',
    title: 'Pengujian',
    description: 'Lihat produk pengujian',
    icon: FlaskConical,
    route: ROUTES.PRODUCT_BOOKING_CATALOG,
  },
  {
    id: 'history',
    title: 'Riwayat Pesanan',
    description: 'Lihat semua Riwayat Pesanan',
    icon: History,
    route: '/pesanan-saya',
  },
];

export default function ServiceShortcut() {
  const navigate = useNavigate();

  return (
    <Card variant="default" className={styles.container}>
      <div className={styles.headerGroup}>
        <h3>Jelajahi Layanan</h3>
        <p>Pilih layanan sesuai kebutuhan Anda.</p>
      </div>

      <div className={styles.grid}>
        {SERVICES.map((item) => {
          const IconComponent = item.icon;
          return (
            <div
              key={item.id}
              className={styles.shortcutCard}
              onClick={() => navigate(item.route)}
            >
              <div className={styles.iconWrapper}>
                <IconComponent size={20} />
              </div>
              <div className={styles.textGroup}>
                <span className={styles.itemTitle}>{item.title}</span>
                <span className={styles.itemDesc}>{item.description}</span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
