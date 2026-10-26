import Input from '@/components/ui/Input/Input';
import ChipButton from '@/components/ui/ChipButton/ChipButton';
import styles from './CatalogSubmissionFilterBar.module.css';

const categories = [
  { id: 'all', label: 'Semua' },
  { id: 'ruangan', label: 'Ruangan' },
  { id: 'produk', label: 'Produk' },
  { id: 'produk-pengujian', label: 'Produk Pengujian' },
  { id: 'jasa', label: 'Layanan Jasa' },
];

export default function CatalogSubmissionFilterBar({
  search,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  totalSubmissions = 0,
}) {
  return (
    <div className={styles.filterWrapper}>
      {/* Search Bar */}
      <div className={styles.searchRow}>
        <Input
          type="search"
          placeholder="Cari riwayat pengajuan produk"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Chips & Total Ajuan */}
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

        <span className={styles.totalText}>
          {totalSubmissions} Ajuan Katalog
        </span>
      </div>
    </div>
  );
}
