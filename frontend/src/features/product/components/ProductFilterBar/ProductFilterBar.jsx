import { useState } from 'react';
import styles from './ProductFilterBar.module.css';

import Input from '@/components/ui/Input/Input';
import ChipButton from '@/components/ui/ChipButton/ChipButton';
import FilterDropdown from '@/components/ui/FilterDropdown/FilterDropdown';

export default function ProductFilterBar({
  totalProducts = 0,
  activeFilters = [],
  searchValue,
  onSearchChange,
}) {
  const [activeChip, setActiveChip] =
    useState('Recomend');

  const [selectedFilters, setSelectedFilters] =
    useState([]);

  return (
    <div className={styles.filterBarContainer}>
      <div className={styles.topRow}>
        <div className={styles.leftGroup}>
          <ChipButton
            label="Recomend"
            isActive={activeChip === 'Recomend'}
            onClick={() => setActiveChip('Recomend')}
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
            options={[
              {
                id: 'informatika',
                label: 'Teknik Informatika',
              },
              {
                id: 'sipil',
                label: 'Teknik Sipil',
              },
              {
                id: 'elektro',
                label: 'Teknik Elektro',
              },
              {
                id: 'mesin',
                label: 'Teknik Mesin',
              },
              {
                id: 'tmj',
                label: 'Teknik Multimedia Jaringan',
              },
            ]}
            selectedValues={selectedFilters}
            onChange={setSelectedFilters}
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

          <span className={styles.totalText}>
            {totalProducts} Produk
          </span>
        </div>
      </div>

      {activeFilters.length > 0 && (
        <div className={styles.activeFilterRow}>
          <span className={styles.activeFilterLabel}>
            Filter :
          </span>

          <span className={styles.activeFilterValues}>
            {activeFilters.join(', ')}
          </span>
        </div>
      )}
    </div>
  );
}