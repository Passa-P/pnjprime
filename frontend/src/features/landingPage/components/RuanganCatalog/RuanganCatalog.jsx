import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import { ChevronRight } from 'lucide-react';

import useInView from '@/hooks/useInView';
import useResponsiveColumns from '@/hooks/useResponsiveColumns';
import RuanganCard from '@/features/ruangan/components/view/RuanganCard/RuanganCard';
import useCatalogList from '@/features/catalog/hooks/useCatalogList';
import { getRoomsApi } from '@/features/catalog/services/catalogService';
import styles from './RuanganCatalog.module.css';

export default function RuanganCatalog() {
  const location = useLocation();
  const isFullCatalogPage = location.pathname === ROUTES.RUANGAN;

  const { items: ruangan, loading, error } = useCatalogList(getRoomsApi);
  const { ref: sectionRef, isInView } = useInView();

  const columns = useResponsiveColumns([
    { maxWidth: 640, columns: 1 },
    { maxWidth: 1024, columns: 2 },
    { maxWidth: Infinity, columns: 3 },
  ]);

  if (loading)
    return (
      <p style={{ padding: '2rem', textAlign: 'center' }}>Memuat ruangan...</p>
    );
  if (error)
    return (
      <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>
        {error}
      </p>
    );
  if (!ruangan?.length)
    return (
      <p style={{ padding: '2rem', textAlign: 'center' }}>Belum ada ruangan.</p>
    );

  // 👇 Jika di Landing Page batasi 6, jika di halaman katalog tampilkan semua
  const displayedRuangan = isFullCatalogPage ? ruangan : ruangan.slice(0, 6);

  const rows = [];

  for (let i = 0; i < displayedRuangan.length; i += columns) {
    rows.push(displayedRuangan.slice(i, i + columns));
  }

  return (
    // 👇 Beri padding tambahan jika di halaman katalog penuh
    <section
      ref={sectionRef}
      className={styles.sectionContainer}
      style={
        isFullCatalogPage ? { paddingTop: '100px', paddingBottom: '50px' } : {}
      }
    >
      {/* Title muncul pertama */}
      <div
        className={`${styles.headerGroup} ${isInView ? 'slide-down' : ''}`}
      >
        <h2>Ruangan</h2>
        <p>Ruang rapat dan fasilitas pendukung kegiatan</p>
      </div>

      {/* Card muncul secara diagonal */}
      <div className={styles.ruanganGrid}>
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className={styles.ruanganRow}>
            {row.map((item, itemIndex) => {
              const stage = rowIndex + itemIndex;

              return (
                <div
                  key={item.id}
                  className={`${styles.ruanganCard} ${isInView ? 'slide-down' : ''}`}
                  style={{
                    animationDelay: `${0.3 + stage * 0.3}s`,
                  }}
                >
                  <RuanganCard item={item} />
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {!isFullCatalogPage && (
        <Link to={ROUTES.RUANGAN} className={styles.linkText}>
          <span>Lihat lebih banyak</span>
          <ChevronRight size={16} strokeWidth={2} />
        </Link>
      )}
    </section>
  );
}
