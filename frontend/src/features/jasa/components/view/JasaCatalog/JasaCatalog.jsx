import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertCircle, RefreshCw } from 'lucide-react';

import useInView from '@/hooks/useInView';
import useResponsiveColumns from '@/hooks/useResponsiveColumns';
import { ROUTES } from '@/constants/routes.constants';
import JasaCard from '../JasaCard/JasaCard';
import JasaFilterBar from '../JasaFilterBar/JasaFilterBar'; // Pakai FilterBar Jasa asli lo
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';

// 👇 IMPORT API DATABASE
import useCatalogList from '@/features/catalog/hooks/useCatalogList';
import { getServicesApi } from '@/features/catalog/services/catalogService';
import { JASA_FILTERS, JURUSAN_FILTERS } from '@/constants/filterOptions';

import styles from './JasaCatalog.module.css';

export default function JasaCatalog() {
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

  // 👇 1. TARIK DATA DARI API
  const { items: dataJasa, loading, error } = useCatalogList(getServicesApi);

  const handleReset = () => {
    setSelectedFilters([]);
    setActiveChip('Rekomendasi');
    setSearchValue('');
  };

  // 👇 2. LOGIKA FILTER (Pakai dataJasa dari API)
  const selectedTypes = selectedFilters.filter((id) =>
    JASA_FILTERS.some((filter) => filter.id === id)
  );

  const selectedDepartments = selectedFilters.filter((id) =>
    JURUSAN_FILTERS.some((filter) => filter.id === id)
  );

  const filteredJasa = (dataJasa || []).filter((item) => {
    const matchesType =
      selectedTypes.length === 0 ||
      selectedTypes.some((id) => id.toLowerCase() === item.type?.toLowerCase());

    const matchesDepartment =
      selectedDepartments.length === 0 ||
      selectedDepartments.some(
        (id) => id.toLowerCase() === item.department?.toLowerCase()
      );

    const keyword = searchValue.toLowerCase().trim();

    const matchesSearch =
      item.name?.toLowerCase().includes(keyword) ||
      item.category?.toLowerCase().includes(keyword) ||
      item.type?.toLowerCase().includes(keyword);

    return matchesType && matchesDepartment && matchesSearch;
  });

  // 👇 3. SORTING
  const sortedJasa = [...filteredJasa].sort((a, b) => {
    if (activeChip === 'Rekomendasi') {
      // Sort by jumlah pesanan (karena DB lo belum tentu ada isRecommended)
      return (parseInt(b.orders) || 0) - (parseInt(a.orders) || 0);
    }

    if (activeChip === 'Terbaru') {
      // Sort by ID terbesar sebagai pengganti createdAt
      return b.id - a.id;
    }

    return 0;
  });

  // 👇 4. PAGINATION
  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(sortedJasa, 9);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // 👇 5. TAMPILAN LOADING & ERROR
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

        <div className={styles.jasaGrid}>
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

          <h3>Gagal memuat katalog jasa</h3>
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
        <JasaFilterBar
          totalJasa={totalItems}
          filterOptions={[...JASA_FILTERS, ...JURUSAN_FILTERS]}
          selectedFilters={selectedFilters}
          onFilterChange={setSelectedFilters}
          activeChip={activeChip}
          onChipChange={setActiveChip}
          searchValue={searchValue}
          onSearchChange={(value) => setSearchValue(value)}
          onReset={handleReset}
        />
      </div>

      <div className={styles.jasaGrid}>
        {paginatedData.length > 0 ? (
          paginatedData.map((item, index) => {
            const rowIndex = Math.floor(index / columns);
            const itemIndex = index % columns;
            const stage = rowIndex + itemIndex;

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
          })
        ) : (
          <p
            style={{
              textAlign: 'center',
              gridColumn: '1 / -1',
              marginTop: '2rem',
            }}
          >
            Jasa tidak ditemukan.
          </p>
        )}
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
