import { useState } from 'react';
import styles from './ProductFilterBar.module.css';

import Input from '@/components/ui/Input/Input';
import ChipButton from '@/components/ui/ChipButton/ChipButton';
import FilterDropdown from '@/components/ui/FilterDropdown/FilterDropdown';

export default function ProductFilterBar({
  totalProducts = 0,
  selectedFilters = [],
  onFilterChange,
  searchValue,
  onSearchChange,
}) {
  const [activeChip, setActiveChip] = useState('Rekomendasi');

  const filterOptions = [
    { id: 'informatika', label: 'Teknik Informatika' },
    { id: 'sipil', label: 'Teknik Sipil' },
    { id: 'elektro', label: 'Teknik Elektro' },
    { id: 'mesin', label: 'Teknik Mesin' },
    { id: 'tmj', label: 'Teknik Multimedia Jaringan' },
  ];

  return (
    <div className={styles.filterBarContainer}>
      <div className={styles.topRow}>
        <div className={styles.leftGroup}>
          <ChipButton
            label="Rekomendasi"
            isActive={activeChip === 'Rekomendasi'}
            onClick={() => setActiveChip('Rekomendasi')}
          />

          <ChipButton
            label="Terbaru"
            isActive={activeChip === 'Terbaru'}
            onClick={() => setActiveChip('Terbaru')}
          />

          <ChipButton
            label="Disewakan"
            isActive={activeChip === 'Disewakan'}
            onClick={() => setActiveChip('Disewakan')}
          />

          <FilterDropdown
            options={filterOptions}
            selectedValues={selectedFilters}
            onChange={onFilterChange}
          />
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

      {selectedFilters.length > 0 && (
        <div className={styles.activeFilterRow}>
          <span className={styles.activeFilterLabel}>Filter :</span>

          <span className={styles.activeFilterValues}>
            {selectedFilters
              .map(
                (id) => filterOptions.find((option) => option.id === id)?.label
              )
              .join(', ')}
          </span>
        </div>
      )}
    </div>
  );
}
