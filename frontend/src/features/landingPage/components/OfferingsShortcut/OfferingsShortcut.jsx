import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';

import Card from '@/components/ui/Card/Card';
import {
  Building2,
  PackageSearch,
  Bookmark,
  FlaskConical,
  ChevronRight,
} from 'lucide-react';
import styles from './OfferingsShortcut.module.css';

const offerings = [
  {
    id: 1,
    title: 'Peminjaman Ruangan',
    description: 'Ruang rapat, aula, dan fasilitas pendukung kegiatan.',
    count: '12 ruangan',
    icon: (
      <Building2
        size={16}
        color="var(--color-mute-badge-text)"
        strokeWidth={2}
      />
    ),
    path: ROUTES.ROOM,
  },
  {
    id: 2,
    title: 'Produk Unggulan',
    description: 'Alat dan berbagai produk hasil PNJ.',
    count: '99 alat uji',
    icon: (
      <PackageSearch
        size={16}
        color="var(--color-mute-badge-text)"
        strokeWidth={2}
      />
    ),
    path: ROUTES.PRODUCT_CATALOG,
  },
  {
    id: 3,
    title: 'Pelayanan Jasa',
    description: 'Pendampingan pembuatan layanan jasa.',
    count: '0 layanan',
    icon: (
      <Bookmark
        size={16}
        color="var(--color-mute-badge-text)"
        strokeWidth={2}
      />
    ),
    path: ROUTES.SERVICE
  },
  {
    id: 4,
    title: 'Produk Pengujian',
    description: 'Pendampingan pembuatan purwarupa produk dan riset terapan.',
    count: '0 layanan',
    icon: (
      <FlaskConical
        size={16}
        color="var(--color-mute-badge-text)"
        strokeWidth={2}
      />
    ),
    path: ROUTES.PRODUCT_BOOKING_CATALOG
  },
];

export default function OfferingsShortcut() {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.headerGroup}>
        <h2>Jelajahi Layanan</h2>
        <p>Pilih kategori untuk melihat katalog lengkapnya.</p>
      </div>

      <div className={styles.cardGrid}>
        {offerings.map((item) => (
          <Card
            key={item.id}
            variant="greenTinted"
            className={styles.offeringsCard}
          >
            <div className={styles.iconWrapper}>{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className={styles.cardFooter}>
              <span className="hint">{item.count}</span>
              <Link to={item.path} className={styles.linkText}>
                <span>Telusuri</span>
                <ChevronRight size={16} strokeWidth={2} />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
