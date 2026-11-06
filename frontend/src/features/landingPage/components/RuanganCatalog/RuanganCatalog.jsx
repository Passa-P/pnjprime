import { Link, useLocation } from 'react-router-dom'; // 👈 Tambah useLocation
import { ROUTES } from '@/constants/routes.constants';
import { ChevronRight } from 'lucide-react';
import RuanganCard from '@/features/ruangan/components/view/RuanganCard/RuanganCard';
import useCatalogList from '@/features/catalog/hooks/useCatalogList';
import { getRoomsApi } from '@/features/catalog/services/catalogService'; 
import styles from './RuanganCatalog.module.css';

export default function RuanganCatalog() {
  // 👇 Deteksi sedang di halaman mana
  const location = useLocation();
  const isFullCatalogPage = location.pathname === ROUTES.RUANGAN;

  const { items: ruangan, loading, error } = useCatalogList(getRoomsApi);

  if (loading) return <p style={{ padding: '2rem', textAlign: 'center' }}>Memuat ruangan...</p>;
  if (error) return <p style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</p>;
  if (!ruangan?.length) return <p style={{ padding: '2rem', textAlign: 'center' }}>Belum ada ruangan.</p>;

  // 👇 Jika di Landing Page batasi 6, jika di halaman katalog tampilkan semua
  const displayedRuangan = isFullCatalogPage ? ruangan : ruangan.slice(0, 6);

  return (
    // 👇 Beri padding tambahan jika di halaman katalog penuh
    <section className={styles.sectionContainer} style={isFullCatalogPage ? { paddingTop: '100px', paddingBottom: '50px' } : {}}>
      <div className={styles.headerGroup}>
        <h2>Ruangan</h2>
        <p>Ruang rapat dan fasilitas pendukung kegiatan</p>
      </div>

      <div className={styles.ruanganGrid}>
        {/* 👇 Render data yang sudah disaring */}
        {displayedRuangan.map((item) => (
          <RuanganCard key={item.id} item={item} />
        ))}
      </div>

      {/* 👇 Sembunyikan tombol "Lihat lebih banyak" jika sudah di halaman katalog penuh */}
      {!isFullCatalogPage && (
        <Link to={ROUTES.RUANGAN} className={styles.linkText}>
          <span>Lihat lebih banyak</span>
          <ChevronRight size={16} strokeWidth={2} />
        </Link>
      )}
    </section>
  );
}