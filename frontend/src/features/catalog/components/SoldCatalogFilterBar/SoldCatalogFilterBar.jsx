import Input from '@/components/ui/Input/Input';
import ChipButton from '@/components/ui/ChipButton/ChipButton';
import styles from './SoldCatalogFilterBar.module.css';

const categories = [
  { id: 'all', label: 'Semua' },
  { id: 'produk', label: 'Produk' },
  { id: 'ruangan', label: 'Ruangan' },
  { id: 'jasa', label: 'Jasa' },
];

export default function SoldCatalogFilterBar({
  search,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  totalSold = 0,
}) {
  return (
    <div className={styles.filterWrapper}>
      {/* Search Bar */}
      <div className={styles.searchRow}>
        <div className={styles.searchWrapper}>
          <Input
            type="search"
            placeholder="Cari riwayat pengajuan produk"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      {/* Chips & Total Terjual */}
      <div className={styles.bottomRow}>
        <div className={styles.chipsGroup}>
          {categories.map((cat) => (
            <ChipButton
              key={cat.id}
              label={cat.label}
              isActive={activeCategory === cat.id}
              className={styles.chipButton}
              onClick={() => onCategoryChange(cat.id)}
            />
          ))}
        </div>

        <span className={styles.totalText}>{totalSold} Terjual</span>
      </div>
    </div>
  );
}