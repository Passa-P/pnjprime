import { ArrowLeft, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import Card from '@/components/ui/Card/Card';
import Input from '@/components/ui/Input/Input';
import ChipButton from '@/components/ui/ChipButton/ChipButton';
import FilterDropdown from '@/components/ui/FilterDropdown/FilterDropdown';
import Button from '@/components/ui/Button/Button';
import styles from './ProdukFilterBar.module.css';

export default function ProdukFilterBar({
  isProdukUnggulan = true,
  totalProduk = 0,
  filterOptions = [],
  selectedFilters = [],
  onFilterChange,
  activeChip,
  onChipChange,
  searchValue = '',
  onSearchChange,
  onReset,
}) {
  const navigate = useNavigate();

  return (
    <Card variant="noBorder" className={styles.filterBarCard}>
      <div className={styles.filterBarContainer}>
        <div className={styles.breadcrumb}>
          <button
            type="button"
            className={styles.backButton}
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={17} strokeWidth={2} />
            <span>Kembali</span>
          </button>

          <span className={styles.breadcrumbSeparator}>/</span>

          <span className={styles.breadcrumbCurrent}>
            {isProdukUnggulan ? 'Produk Unggulan' : 'Produk Pengujian'}
          </span>
        </div>

        <div className={styles.topRow}>
          <div className={styles.leftGroup}>
            <ChipButton
              label="Rekomendasi"
              isActive={activeChip === 'Rekomendasi'}
              onClick={() => onChipChange('Rekomendasi')}
            />

            <ChipButton
              label="Terbaru"
              isActive={activeChip === 'Terbaru'}
              onClick={() => onChipChange('Terbaru')}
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
                placeholder="Cari nama produk atau jenis produk"
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>

            <div className={styles.resetWrapper}>
              <Button
                variant="iconOnly"
                title="Reset Filter"
                onClick={onReset}
                className={styles.resetButton}
              >
                <RotateCcw size={16} />
              </Button>
            </div>

            <span className={styles.totalText}>{totalProduk} Produk</span>
          </div>
        </div>

        {selectedFilters.length > 0 && (
          <div className={styles.activeFilterRow}>
            <span className={styles.activeFilterLabel}>Filter :</span>

            <span className={styles.activeFilterValues}>
              {selectedFilters
                .map(
                  (id) =>
                    filterOptions.find((option) => option.id === id)?.label
                )
                .join(', ')}
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}
