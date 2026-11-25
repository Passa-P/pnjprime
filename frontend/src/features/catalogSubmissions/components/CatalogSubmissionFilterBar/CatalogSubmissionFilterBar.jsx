import { RotateCcw } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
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
  searchPlaceholder = 'Cari riwayat pengajuan katalog',
  activeCategory,
  onCategoryChange,
  totalSubmissions = 0,
  onReset,
}) {
  const handleReset = () => {
    onSearchChange('');
    onCategoryChange('all');
  };
  return (
    <div className={styles.filterWrapper}>
      {/* Search Bar */}
      <div className={styles.searchRow}>
        <div className={styles.searchWrapper}>
          <Input
            type="search"
            placeholder={searchPlaceholder}
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className={styles.resetWrapper}>
          <Button
            variant="iconOnly"
            title="Reset Filter"
            onClick={handleReset}
            className={styles.resetBox}
          >
            <RotateCcw size={16} />
          </Button>
        </div>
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
