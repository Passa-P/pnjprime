import styles from './ProductFilterBar.module.css';
import Input from '@/components/ui/Input/Input';

export default function ProductFilterBar({
  totalProducts = 0,
  activeFilters = [],
  searchValue,
  onSearchChange,
}) {
  return (
    <div className={styles.filterBarContainer}>
      <div className={styles.topRow}>
        <div className={styles.leftGroup}>
          {/* Placeholder ChipButton Sorting */}
          <div className={styles.placeholder}>
            [ChipButton Sorting: Recomend, Terbaru, Disewakan]
          </div>

          {/* Placeholder FilterDropdown */}
          <div className={styles.placeholder}>[FilterDropdown]</div>
        </div>

        <div className={styles.rightGroup}>
          <div className={styles.searchContainer}>
            <Input
              type="search"
              placeholder="Cari produk atau jenis produk"
              value={searchValue}
              onChange={onSearchChange}
            />
          </div>

          <span className={styles.totalText}>{totalProducts} Produk</span>
        </div>
      </div>

      {/* Baris Indikator Filter Aktif */}
      {activeFilters.length > 0 && (
        <div className={styles.activeFilterRow}>
          <span className={styles.activeFilterLabel}>Filter : </span>
          <span className={styles.activeFilterValues}>
            {activeFilters.join(', ')}
          </span>
        </div>
      )}
    </div>
  );
}
