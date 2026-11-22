import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertCircle, RefreshCw } from 'lucide-react';

import useInView from '@/hooks/useInView';
import useResponsiveColumns from '@/hooks/useResponsiveColumns';
import { ROUTES } from '@/constants/routes.constants';
import RuanganCard from '../RuanganCard/RuanganCard';
import RuanganFilterBar from '../RuanganFilterBar/RuanganFilterBar';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

// 👇 GANTI IMPORT DUMMY DENGAN IMPORT API DATABASE
import useCatalogList from '@/features/catalog/hooks/useCatalogList';
import { getRoomsApi } from '@/features/catalog/services/catalogService';

import { RUANGAN_FILTERS } from '@/constants/filterOptions';

import styles from './RuanganCatalog.module.css';

export default function RuanganCatalog() {
  const navigate = useNavigate();
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [activeChip, setActiveChip] = useState('Rekomendasi');
  const [searchValue, setSearchValue] = useState('');

  const { ref: sectionRef, isInView } = useInView();

  const columns = useResponsiveColumns([
    { maxWidth: 640, columns: 1 },
    { maxWidth: 1024, columns: 2 },
    { maxWidth: Infinity, columns: 3 },
  ]);

  // 👇 1. TARIK DATA DARI DATABASE
  const { items: ruanganData, loading, error } = useCatalogList(getRoomsApi);

  // 👇 2. LOGIKA FILTER (Tetap dipertahankan, tapi pakai data dari API)
  const filteredRuangan = (ruanganData || []).filter((ruangan) => {
    const selectedTypes = selectedFilters.filter(
      (id) => !id.startsWith('kapasitas-')
    );

    const selectedCapacities = selectedFilters.filter((id) =>
      id.startsWith('kapasitas-')
    );

    // Filter jenis ruangan (pastikan properti typeId atau type ada di API)
    const matchesType =
      selectedTypes.length === 0 ||
      selectedTypes.includes(ruangan.typeId || ruangan.type);

    // Filter kapasitas
    const matchesCapacity =
      selectedCapacities.length === 0 ||
      selectedCapacities.some((id) => {
        switch (id) {
          case 'kapasitas-10-50':
            return ruangan.capacity >= 10 && ruangan.capacity <= 50;

          case 'kapasitas-51-100':
            return ruangan.capacity >= 51 && ruangan.capacity <= 100;

          case 'kapasitas-101-plus':
            return ruangan.capacity > 100;

          default:
            return false;
        }
      });

    // Filter pencarian
    const keyword = searchValue.toLowerCase().trim();

    const matchesSearch =
      ruangan.name?.toLowerCase().includes(keyword) ||
      ruangan.type?.toLowerCase().includes(keyword);

    return matchesType && matchesCapacity && matchesSearch;
  });

  // Logika Sorting
  const sortedRuangan = [...filteredRuangan].sort((a, b) => {
    if (activeChip === 'Rekomendasi') {
      return Number(b.isRecommended) - Number(a.isRecommended);
    }

    if (activeChip === 'Terbaru') {
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    }

    return 0;
  });

  const handleReset = () => {
    setSelectedFilters([]);
    setActiveChip('Rekomendasi');
    setSearchValue('');
  };

  // Pagination
  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(sortedRuangan, 9);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // 👇 3. TAMPILAN LOADING & ERROR
  if (loading) {
    return (
      <section className={styles.catalogContainer}>
        <div className={styles.skeletonFilterBar}>
          <div className={styles.skeletonChipGroup}>
            <div className={styles.skeletonChip} />
            <div className={styles.skeletonChipSmall} />
            <div className={styles.skeletonChipSmall} />
          </div>

          <div className={styles.skeletonSearch} />

          <div className={styles.skeletonRightGroup}>
            <div className={styles.skeletonReset} />
            <div className={styles.skeletonCount} />
          </div>
        </div>

        <div className={styles.ruanganGrid}>
          {Array.from({ length: 6 }).map((_, index) => (
            <div className={styles.skeletonCard} key={index}>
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
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className={styles.catalogContainer}>
        <div className={styles.errorContainer}>
          <div className={styles.errorIcon}>
            <AlertCircle size={28} />
          </div>

          <h3>Gagal memuat katalog ruangan</h3>
          <p>{error}</p>

          <button
            type="button"
            className={styles.retryBtn}
            onClick={() => window.location.reload()}
          >
            <RefreshCw size={16} />
            Coba Lagi
          </button>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className={styles.catalogContainer}>
      <div
        className={`${styles.filter} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: '0.1s' }}
      >
        <RuanganFilterBar
          totalRuangan={totalItems}
          filterOptions={RUANGAN_FILTERS}
          selectedFilters={selectedFilters}
          onFilterChange={setSelectedFilters}
          activeChip={activeChip}
          onChipChange={setActiveChip}
          searchValue={searchValue}
          onSearchChange={(value) => setSearchValue(value)}
          onReset={handleReset}
        />
      </div>

      <div className={styles.ruanganGrid}>
        {paginatedData.map((item, index) => {
          const rowIndex = Math.floor(index / columns);
          const itemIndex = index % columns;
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

      {totalPages > 1 && (
        <div className={styles.paginationWrapper}>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={9}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </section>
  );
}
