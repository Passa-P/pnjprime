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

  const displayedRuangan = isFullCatalogPage ? ruangan : ruangan.slice(0, 6);

  const itemsToDisplay = loading ? Array.from({ length: 6 }) : displayedRuangan;

  const rows = [];

  for (let i = 0; i < itemsToDisplay.length; i += columns) {
    rows.push(itemsToDisplay.slice(i, i + columns));
  }

  if (error && !ruangan.length) {
    return (
      <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>
        {error}
      </p>
    );
  }

  if (!loading && !ruangan.length) {
    return (
      <section
        ref={sectionRef}
        className={styles.sectionContainer}
        style={
          isFullCatalogPage
            ? { paddingTop: '100px', paddingBottom: '50px' }
            : {}
        }
      >
        <div
          className={`${styles.headerGroup} ${isInView ? 'slide-down' : ''}`}
        >
          <h2>Ruangan</h2>
          <p>Ruang rapat dan fasilitas pendukung kegiatan</p>
        </div>

        <p style={{ padding: '2rem', textAlign: 'center' }}>
          Belum ada ruangan.
        </p>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className={styles.sectionContainer}
      style={
        isFullCatalogPage ? { paddingTop: '100px', paddingBottom: '50px' } : {}
      }
    >
      <div className={`${styles.headerGroup} ${isInView ? 'slide-down' : ''}`}>
        <h2>Ruangan</h2>
        <p>Ruang rapat dan fasilitas pendukung kegiatan</p>
      </div>

      <div className={styles.ruanganGrid}>
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className={styles.ruanganRow}>
            {row.map((item, itemIndex) => {
              const stage = rowIndex + itemIndex;

              if (loading) {
                return (
                  <div key={itemIndex} className={styles.skeletonCard}>
                    <div className={styles.skeletonImage} />
                    <div className={styles.skeletonContent}>
                      <div className={styles.skeletonTitle} />
                      <div className={styles.skeletonLine} />
                      <div className={styles.skeletonLineShort} />
                      <div className={styles.skeletonFooter}>
                        <div className={styles.skeletonButton} />
                        <div className={styles.skeletonPrice} />
                      </div>
                    </div>
                  </div>
                );
              }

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
