import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom'; // 👈 Tambah useLocation
import { ROUTES } from '@/constants/routes.constants';
import { ChevronRight } from 'lucide-react';
import JasaCard from '@/features/jasa/components/view/JasaCard/JasaCard';
import useCatalogList from '@/features/catalog/hooks/useCatalogList';
import { getServicesApi } from '@/features/catalog/services/catalogService';
import styles from './JasaCatalog.module.css';

export default function JasaCatalog() {
  const [animate, setAnimate] = useState(false);
  
  // 👇 Deteksi sedang di halaman mana
  const location = useLocation();
  const isFullCatalogPage = location.pathname === ROUTES.JASA; 

  const { items: jasa, loading, error } = useCatalogList(getServicesApi);

  useEffect(() => {
    setAnimate(true);
  }, []);

  if (loading) return <p style={{ padding: '2rem', textAlign: 'center' }}>Memuat jasa...</p>;
  if (error) return <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</p>;
  if (!jasa?.length) return <p style={{ padding: '2rem', textAlign: 'center' }}>Belum ada jasa.</p>;

  // 👇 Jika di Landing Page batasi 6, jika di halaman katalog tampilkan semua
  const displayedJasa = isFullCatalogPage ? jasa : jasa.slice(0, 6);

  return (
    // 👇 Beri padding tambahan jika di halaman katalog penuh (bukan landing)
    <section className={styles.sectionContainer} style={isFullCatalogPage ? { paddingTop: '100px', paddingBottom: '50px' } : {}}>
      <div className={`${styles.uShapeWrapper} ${animate ? styles.slideDown : ''}`}>
        <svg className={styles.svgBg} viewBox="0 0 1000 600" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="yellowGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFDF20" />
              <stop offset="100%" stopColor="#E5C400" />
            </linearGradient>
          </defs>
          <path d="M 0,180 L 0,120 L 15,120 A 50,40 0 0,1 65,160 L 65,450 A 40,40 0 0,0 105,490 L 895,490 A 40,40 0 0,0 935,450 L 935,160 A 50,40 0 0,1 985,120 L 1000,120 L 1000,540 A 60,60 0 0,1 940,600 L 60,600 A 60,60 0 0,1 0,540 Z" fill="url(#yellowGradient)" />
        </svg>

        <div className={`${styles.accentDot} ${styles.dotLeft}`} />
        <div className={`${styles.accentDot} ${styles.dotRight}`} />

        <div className={styles.contentInner}>
          <div className={styles.headerGroup}>
            <h2>Pelayanan Jasa</h2>
            <p>Produk Unggulan dan Produk Disewakan</p>
          </div>

          <div className={styles.jasaGrid}>
            {/* 👇 Render data yang sudah disaring */}
            {displayedJasa.map((item) => (
              <JasaCard key={item.id} item={item} />
            ))}
          </div>

          {/* 👇 Sembunyikan tombol "Lihat lebih banyak" jika sudah di halaman katalog penuh */}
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