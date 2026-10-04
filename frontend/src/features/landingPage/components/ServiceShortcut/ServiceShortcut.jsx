import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';

import Card from '@/components/ui/Card/Card';
import {
  Building2,
  PackageSearch,
  FlaskConical,
  ChevronRight,
} from 'lucide-react';
import styles from './ServiceShortcut.module.css';

const services = [
  {
    id: 1,
    title: 'Peminjaman Ruangan',
    description: 'Ruang rapat, aula, dan fasilitas pendukung kegiatan.',
    count: '12 ruangan',
    icon: <Building2 size={24} color="#62748E" strokeWidth={2} />,
    path: ROUTES.ROOM
  },
  {
    id: 2,
    title: 'Produk',
    description: 'Alat dan berbagai produk hasil PNJ.',
    count: '99 alat uji',
    icon: <PackageSearch size={24} color="#62748E" strokeWidth={2} />,
    path: ROUTES.PRODUCT,
  },
  {
    id: 3,
    title: 'Pengujian',
    description: 'Pendampingan pembuatan purwarupa produk dan riset terapan.',
    count: '0 layanan',
    icon: <FlaskConical size={24} color="#62748E" strokeWidth={2} />,
  },
];

export default function ServiceShortcut() {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.headerGroup}>
        <h2>Jelajahi Layanan</h2>
        <p>Pilih kategori untuk melihat katalog lengkapnya.</p>
      </div>

      <div className={styles.cardGrid}>
        {services.map((item) => (
          <Card
            key={item.id}
            variant="greenTinted"
            className={styles.serviceCard}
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
