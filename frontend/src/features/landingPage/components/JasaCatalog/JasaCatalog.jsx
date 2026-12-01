import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import { ChevronRight } from 'lucide-react';

import useInView from '@/hooks/useInView';
import useResponsiveColumns from '@/hooks/useResponsiveColumns';
import JasaCard from '@/features/jasa/components/view/JasaCard/JasaCard';
import useCatalogList from '@/features/catalog/hooks/useCatalogList';
import { getServicesApi } from '@/features/catalog/services/catalogService';
import styles from './JasaCatalog.module.css';

const JUMLAH_TAMPIL = 6;

export default function JasaCatalog() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const { ref: contentRef, isInView } = useInView();

  const columns = useResponsiveColumns([
    { maxWidth: 640, columns: 1 },
    { maxWidth: 1024, columns: 2 },
    { maxWidth: Infinity, columns: 3 },
  ]);

  const location = useLocation();
  const isFullCatalogPage = location.pathname === ROUTES.JASA;

  const { items: jasa, loading, error } = useCatalogList(getServicesApi);

  const displayedJasa = isFullCatalogPage ? jasa : jasa.slice(0, JUMLAH_TAMPIL);

  const itemsToDisplay = loading
    ? Array.from({ length: JUMLAH_TAMPIL })
    : displayedJasa;

  const rows = [];

  for (let i = 0; i < itemsToDisplay.length; i += columns) {
    rows.push(itemsToDisplay.slice(i, i + columns));
  }

  if (error && !jasa.length) {
    return (
      <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>
        {error}
      </p>
    );
  }

  if (!loading && !jasa.length) {
    return (
      <section
        className={styles.sectionContainer}
        style={
          isFullCatalogPage
            ? { paddingTop: '100px', paddingBottom: '50px' }
            : {}
        }
      >
        <div
          className={`${styles.uShapeWrapper} ${animate ? styles.slideDown : ''}`}
        >
          <div className={styles.contentInner} ref={contentRef}>
            <div
              className={`${styles.headerGroup} ${isInView ? 'slide-down' : ''}`}
            >
              <h2>Pelayanan Jasa</h2>
              <p>Layanan jasa konsultasi, desain, pelatihan, dan pengujian dari PNJ</p>
            </div>

            <p style={{ padding: '2rem', textAlign: 'center' }}>
              Belum ada jasa.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={styles.sectionContainer}
      style={
        isFullCatalogPage ? { paddingTop: '100px', paddingBottom: '50px' } : {}
      }
    >
      <div
        className={`${styles.uShapeWrapper} ${animate ? styles.slideDown : ''}`}
      >
        <svg
          className={styles.svgBg}
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="yellowGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFDF20" />
              <stop offset="100%" stopColor="#E5C400" />
            </linearGradient>
          </defs>

          <path
            d="M 0,180 L 0,120 L 15,120 A 50,40 0 0,1 65,160 L 65,450 A 40,40 0 0,0 105,490 L 895,490 A 40,40 0 0,0 935,450 L 935,160 A 50,40 0 0,1 985,120 L 1000,120 L 1000,540 A 60,60 0 0,1 940,600 L 60,600 A 60,60 0 0,1 0,540 Z"
            fill="url(#yellowGradient)"
          />
        </svg>

        <div className={`${styles.accentDot} ${styles.dotLeft}`} />
        <div className={`${styles.accentDot} ${styles.dotRight}`} />

        <div className={styles.contentInner} ref={contentRef}>
          <div
            className={`${styles.headerGroup} ${isInView ? 'slide-down' : ''}`}
          >
            <h2>Pelayanan Jasa</h2>
            <p>Layanan jasa konsultasi, desain, pelatihan, dan pengujian dari PNJ</p>
          </div>

          <div className={styles.jasaGrid}>
            {rows.map((row, rowIndex) => (
              <div key={rowIndex} className={styles.jasaRow}>
                {row.map((item, itemIndex) => {
                  const stage = rowIndex + itemIndex;

                  if (loading) {
                    return (
                      <div className={styles.skeletonCard} key={itemIndex}>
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
                      className={`${styles.jasaCard} ${isInView ? 'slide-down' : ''}`}
                      style={{
                        animationDelay: `${0.3 + stage * 0.3}s`,
                      }}
                    >
                      <JasaCard item={item} />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {!isFullCatalogPage && (
            <Link to={ROUTES.JASA} className={styles.linkText}>
              <span>Lihat lebih banyak</span>
              <ChevronRight size={16} strokeWidth={2} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
