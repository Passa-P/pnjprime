import { useState } from 'react';
import { RotateCcw, Plus } from 'lucide-react';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Button from '@/components/ui/Button/Button';
import ChipButton from '@/components/ui/ChipButton/ChipButton';
import RadioCard from '@/components/ui/RadioCard/RadioCard';
import styles from './OrderFilterBar.module.css';

import {
  initialFilters,
  orderStatusOptions,
  paymentStatusOptions,
  verificationStatusOptions,
  categories,
  CATALOG_FILTERS,
} from '@/features/order/constants/orderFilter.constants';

export default function OrderFilterBar({
  variant = 'default',
  showSearch = true,
  showCreateButton = false,
  createButtonLabel = 'Buat Pesanan Baru',
  showDropdowns = false,
  showCategories = false,
  showRadioCards = false,
  radioOptions = [],
  selectedRadioValue,
  onRadioChange,
  totalCatalog,
  totalSubmission,
  searchPlaceholder = 'Cari nomor pesanan, ruangan, produk',
  onCreateClick,
  onFilterChange,
  onCategoryChange,
}) {
  const [filters, setFilters] = useState(initialFilters);
  const [activeCategory, setActiveCategory] = useState('all');

  const handleFilterUpdate = (key, value) => {
    const updated = { ...filters, [key]: value };

    setFilters(updated);
    onFilterChange?.(updated);
  };

  const handleReset = () => {
    const resetFilters = { ...initialFilters };

    setFilters(resetFilters);
    setActiveCategory('all');
    onFilterChange?.(resetFilters);
    onCategoryChange?.('all');
  };

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    onCategoryChange?.(categoryId);
  };

  if (
    variant === 'adminVerification' ||
    variant === 'adminVerificationHistory'
  ) {
    return (
      <div className={styles.filterWrapper}>
        <div className={styles.topRow}>
          <div className={styles.searchWrapper}>
            <Input
              type="search"
              placeholder={searchPlaceholder}
              value={filters.search}
              onChange={(e) => handleFilterUpdate('search', e.target.value)}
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

          {totalSubmission != null && (
            <span className={styles.totalCatalog}>
              {totalSubmission} katalog
            </span>
          )}
        </div>

        <div className={styles.adminBottomRow}>
          {categories.map((cat) => (
            <ChipButton
              key={cat.id}
              label={cat.label}
              isActive={activeCategory === cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className={styles.chipButton}
            />
          ))}

          {variant === 'adminVerification' ? (
            <>
              <div className={styles.dropdownItem}>
                <Dropdown
                  value={filters.orderStatus}
                  options={orderStatusOptions}
                  onChange={(val) => handleFilterUpdate('orderStatus', val)}
                />
              </div>
              <div className={styles.dropdownItem}>
                <Dropdown
                  value={filters.paymentStatus}
                  options={paymentStatusOptions}
                  onChange={(val) => handleFilterUpdate('paymentStatus', val)}
                />
              </div>
            </>
          ) : (
            <div className={`${styles.shortDropdown}`}>
              <Dropdown
                value={filters.verificationStatus}
                options={verificationStatusOptions}
                onChange={(val) =>
                  handleFilterUpdate('verificationStatus', val)
                }
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.filterWrapper}>
      {showSearch && (
        <div className={styles.topRow}>
          <div className={styles.searchWrapper}>
            <Input
              type="search"
              placeholder={searchPlaceholder}
              value={filters.search}
              onChange={(e) => handleFilterUpdate('search', e.target.value)}
            />
          </div>

          {showCreateButton && (
            <Button
              variant="blue"
              className={styles.buttonOrder}
              onClick={onCreateClick}
            >
              <Plus size={18} />
              {createButtonLabel}
            </Button>
          )}
        </div>
      )}

      {/* Category Chips Row */}
      {showCategories && (
        <div className={styles.chipsRow}>
          {categories.map((cat) => (
            <ChipButton
              key={cat.id}
              label={cat.label}
              isActive={activeCategory === cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className={styles.chipButton}
            />
          ))}

          {totalCatalog != null && (
            <span className={styles.totalCatalog}>{totalCatalog} katalog</span>
          )}
        </div>
      )}

      {showRadioCards && (
        <div className={styles.radioRow}>
          <RadioCard
            name="offerTypeFilter"
            columns={3}
            options={radioOptions}
            selectedValue={selectedRadioValue}
            variant="secondary"
            onChange={onRadioChange}
          />
        </div>
      )}

      {showDropdowns && (
        <div className={styles.bottomRow}>
          {variant === 'catalog' ? (
            <div
              className={`${styles.catalogFilterGroup} ${
                selectedRadioValue === 'produk'
                  ? styles.fullWidth
                  : styles.withMinWidth
              }`}
            >
              {(CATALOG_FILTERS[selectedRadioValue] ?? []).map((filter) => (
                <div className={styles.filterGroup} key={filter.key}>
                  <Dropdown
                    label={filter.label}
                    value={filters[filter.key]}
                    options={filter.options}
                    onChange={(val) => handleFilterUpdate(filter.key, val)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className={styles.filterGroup}>
                <Dropdown
                  label="Semua Status Pesanan"
                  value={filters.orderStatus}
                  options={orderStatusOptions}
                  onChange={(val) => handleFilterUpdate('orderStatus', val)}
                />
              </div>

              <div className={styles.filterGroup}>
                <Dropdown
                  label="Semua Status Pembayaran"
                  value={filters.paymentStatus}
                  options={paymentStatusOptions}
                  onChange={(val) => handleFilterUpdate('paymentStatus', val)}
                />
              </div>

              <div className={styles.filterGroup}>
                <Input
                  label="Dari Tanggal"
                  type="date"
                  value={filters.startDate}
                  customInputWrapper={styles.inputWrapper}
                  onChange={(e) =>
                    handleFilterUpdate('startDate', e.target.value)
                  }
                />
              </div>

              <div className={styles.filterGroup}>
                <Input
                  label="Sampai Tanggal"
                  type="date"
                  value={filters.endDate}
                  customInputWrapper={styles.inputWrapper}
                  onChange={(e) =>
                    handleFilterUpdate('endDate', e.target.value)
                  }
                />
              </div>
            </>
          )}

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
      )}
    </div>
  );
}
