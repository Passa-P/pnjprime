import { useNavigate } from 'react-router-dom';
import {
  Building2,
  PackageSearch,
  Bookmark,
  Briefcase,
  FlaskConical,
  History,
} from 'lucide-react';

import useInView from '@/hooks/useInView';
import useResponsiveColumns from '@/hooks/useResponsiveColumns';
import Card from '@/components/ui/Card/Card';
import { ROUTES } from '@/constants/routes.constants';

import styles from './LayananShortcut.module.css';

const JASA = [
  {
    id: 'ruangan',
    title: 'Sewa Ruangan',
    description: 'Booking ruangan untuk kegiatan',
    icon: Building2,
    route: ROUTES.RUANGAN,
  },
  {
    id: 'produk',
    title: 'Produk Unggulan',
    description: 'Cari dan temukan produk',
    icon: PackageSearch,
    route: ROUTES.PRODUK_CATALOG,
  },
  {
    id: 'testingProduk',
    title: 'Produk Pengujian',
    description: 'Lihat produk pengujian',
    icon: FlaskConical,
    route: ROUTES.PRODUK_BOOKING_CATALOG,
  },
  {
    id: 'jasa',
    title: 'Pelayanan Jasa',
    description: 'Lihat layanan jasa',
    icon: Bookmark,
    route: ROUTES.JASA,
  },
  {
    id: 'training',
    title: 'Pelatihan',
    description: 'Pusat pelatihan',
    icon: Briefcase,
    Rurl: 'https://lms-rtpu.pnj.ac.id/course',
  },
  {
    id: 'history',
    title: 'Riwayat Pesanan',
    description: 'Lihat semua Riwayat Pesanan',
    icon: History,
    route: '/pesanan-saya',
  },
];

export default function LayananShortcut() {
  const navigate = useNavigate();

  const { ref: sectionRef, isInView } = useInView();

  const columns = useResponsiveColumns([
    { maxWidth: 640, columns: 1 },
    { maxWidth: Infinity, columns: 2 },
  ]);

  return (
    <Card variant="default" className={styles.container}>
      <div className={styles.headerGroup}>
        <h3>Jelajahi Layanan</h3>
        <p>Pilih layanan sesuai kebutuhan Anda.</p>
      </div>

      <div ref={sectionRef} className={styles.grid}>
        {JASA.map((item, index) => {
          const IconComponent = item.icon;

          const rowIndex = Math.floor(index / columns);
          const itemIndex = index % columns;
          const stage = rowIndex + itemIndex;

          return (
            <div
              key={item.id}
              className={`${styles.shortcutCard} ${
                isInView ? 'slide-down' : ''
              }`}
              style={{
                animationDelay: `${0.9 + stage * 0.15}s`,
              }}
              onClick={() =>
                item.Rurl
                  ? window.open(item.Rurl, '_blank', 'noopener,noreferrer')
                  : navigate(item.route)
              }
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
