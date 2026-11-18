import Input from '@/components/ui/Input/Input';
import styles from './MasterDataFilterBar.module.css';

export default function MasterDataFilterBar({
  categories = [],
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  groupCount = 0,
  totalValuesCount = 0,
}) {
  const activeLabel =
    categories.find((cat) => cat.key === activeCategory)?.label?.toLowerCase() ||
    'umum';

  return (
    <div className={styles.filterContainer}>
      {/* Row 1: Category Tabs */}
      <div className={styles.tabsGrid}>
        {categories.map((cat) => {
          const isActive = cat.key === activeCategory;
          return (
            <button
              key={cat.key}
              type="button"
              className={`${styles.tabButton} ${isActive ? styles.tabActive : ''}`}
              onClick={() => onSelectCategory(cat.key)}
            >
              <span className={styles.tabLabel}>{cat.label}</span>
              <span className={styles.tabBadge}>{cat.badgeCount}</span>
            </button>
          );
        })}
      </div>

      {/* Row 2: Search Input & Summary Count */}
      <div className={styles.searchBarRow}>
        <div className={styles.searchInputWrapper}>
          <Input
            type="search"
            placeholder={`Cari nama data di kategori ${activeLabel}...`}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className={styles.summaryText}>
          <span>{groupCount} kelompok data</span>
          <span className={styles.dot}>•</span>
          <span>{totalValuesCount} nilai dropdown</span>
        </div>
      </div>
    </div>
  );
}