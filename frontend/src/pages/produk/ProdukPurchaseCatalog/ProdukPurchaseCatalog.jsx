import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertCircle, RefreshCw } from 'lucide-react';

import useInView from '@/hooks/useInView';
import useResponsiveColumns from '@/hooks/useResponsiveColumns';
import { ROUTES } from '@/constants/routes.constants';
import ProdukCard from '@/features/produk/components/view/ProdukCard/ProdukCard';
import ProdukFilterBar from '@/features/produk/components/view/ProdukFilterBar/ProdukFilterBar';
import useCatalogList from '@/features/catalog/hooks/useCatalogList';
import { getProductsApi } from '@/features/catalog/services/catalogService';
import usePagination from '@/hooks/usePagination';
import Pagination from '@/components/ui/Pagination/Pagination';
import { PURCHASE_FILTERS } from '@/constants/filterOptions';
import { JURUSAN_FILTERS } from '@/constants/filterOptions';

import styles from './ProdukPurchaseCatalog.module.css';

export default function ProdukPurchaseCatalog() {
  const navigate = useNavigate();
  const { items: produk, loading, error } = useCatalogList(getProductsApi);

  const [selectedFilters, setSelectedFilters] = useState([]);
  const [activeChip, setActiveChip] = useState('Rekomendasi');
  const [searchValue, setSearchValue] = useState('');

  const { ref: sectionRef, isInView } = useInView();

  const columns = useResponsiveColumns([
    { maxWidth: 640, columns: 1 },
    { maxWidth: 1024, columns: 2 },
    { maxWidth: Infinity, columns: 3 },
  ]);

  const filterOptions = PURCHASE_FILTERS;

  const handleReset = () => {
    setSelectedFilters([]);
    setActiveChip('Rekomendasi');
    setSearchValue('');
  };

  // 1. Filter Produk Jual
  let dataProduk =
    produk?.filter((p) => p.offeringsType === 'productOrder') || [];

  const selectedDepartments = selectedFilters.filter((id) =>
    JURUSAN_FILTERS.some((filter) => filter.id === id)
  );

  const selectedAvailability = selectedFilters.filter((id) =>
    ['ready', 'pre_order'].includes(id)
  );

  // 2. Filter Jurusan
  if (selectedDepartments.length > 0) {
    dataProduk = dataProduk.filter((item) =>
      selectedDepartments.includes(item.department)
    );
  }

  // 3. Filter Ketersediaan Produk
  if (selectedAvailability.length > 0) {
    dataProduk = dataProduk.filter((item) => {
      const status = (
        item.availabilityStatus ??
        item.statusKetersediaan ??
        ''
      ).toLowerCase();

      return selectedAvailability.some((filter) => {
        if (filter === 'ready') {
          return status === 'ready' || status === 'ready stok';
        }

        if (filter === 'pre_order') {
          return status === 'pre_order' || status === 'pre-order';
        }

        return false;
      });
    });
  }

  console.log('SELECTED FILTERS:', selectedFilters);
  console.log('SELECTED AVAILABILITY:', selectedAvailability);

  console.log(
    'PRODUCT DATA:',
    produk?.map((item) => ({
      id: item.id,
      name: item.name,
      availabilityStatus: item.availabilityStatus,
      statusKetersediaan: item.statusKetersediaan,
      allKeys: Object.keys(item),
    }))
  );

  // 4. Search
  if (searchValue) {
    dataProduk = dataProduk.filter(
      (p) =>
        p.name?.toLowerCase().includes(searchValue.toLowerCase()) ||
        p.category?.toLowerCase().includes(searchValue.toLowerCase())
    );
  }

  // 5. Sort
  dataProduk.sort((a, b) => {
    if (activeChip === 'Rekomendasi') {
      return (parseInt(b.orders) || 0) - (parseInt(a.orders) || 0);
    }

    if (activeChip === 'Terbaru') return b.id - a.id;

    return 0;
  });

  // 6. Pagination
  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(dataProduk, 9);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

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

        <div className={styles.produkGrid}>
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

          <h3>Gagal memuat katalog produk unggulan</h3>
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
        <ProdukFilterBar
          totalProduk={totalItems}
          filterOptions={filterOptions}
          selectedFilters={selectedFilters}
          onFilterChange={setSelectedFilters}
          activeChip={activeChip}
          onChipChange={setActiveChip}
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          onReset={handleReset}
        />
      </div>

      <div className={styles.produkGrid}>
        {paginatedData.length > 0 ? (
          paginatedData.map((item, index) => {
            const rowIndex = Math.floor(index / columns);
            const itemIndex = index % columns;
            const stage = rowIndex + itemIndex;

            return (
              <div
                key={item.id}
                className={`${styles.produkCard} ${isInView ? 'slide-down' : ''}`}
                style={{
                  animationDelay: `${0.3 + stage * 0.3}s`,
                }}
              >
                <ProdukCard item={item} />
              </div>
            );
          })
        ) : (
          <p className={styles.emptyMessage}>Produk tidak ditemukan.</p>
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
