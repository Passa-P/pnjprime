import { useState } from 'react';
import { RotateCcw, Plus } from 'lucide-react';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Button from '@/components/ui/Button/Button';
import ChipButton from '@/components/ui/ChipButton/ChipButton';
import styles from './OrderFilterBar.module.css';

const initialFilters = {
  orderStatus: 'all',
  paymentStatus: 'all',
  startDate: '',
  endDate: '',
};

const defaultOrderStatusOptions = [
  { value: 'all', label: 'Semua Status' },
  { value: 'waiting', label: 'Menunggu Persetujuan' },
  { value: 'approved', label: 'Disetujui / Proses' },
  { value: 'rejected', label: 'Ditolak' },
  { value: 'canceled', label: 'Dibatalkan' },
  { value: 'done', label: 'Selesai' },
];

const defaultPaymentStatusOptions = [
  { value: 'all', label: 'Semua Status' },
  { value: 'waiting', label: 'Menunggu Pembayaran' },
  { value: 'paid', label: 'Lunas' },
  { value: 'failed', label: 'Gagal' },
  { value: 'expired', label: 'Kadaluarsa' },
];

const defaultCategories = [
  { id: 'all', label: 'Semua' },
  { id: 'room', label: 'Ruangan' },
  { id: 'product', label: 'Produk' },
];

export default function OrderFilterBar({
  showSearch = true,
  showCreateButton = false,
  showDropdowns = false,
  showCategories = false,
  searchPlaceholder = 'Cari nomor booking, ruangan, produk',
  categories = defaultCategories,
  orderStatusOptions = defaultOrderStatusOptions,
  paymentStatusOptions = defaultPaymentStatusOptions,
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
    setFilters(initialFilters);
    onFilterChange?.(initialFilters);
  };

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    onCategoryChange?.(categoryId);
  };

  return (
    <div className={styles.filterWrapper}>
      {/* Top Row: Search Input & Optional Create Button */}
      {showSearch && (
        <div className={styles.topRow}>
          <div className={styles.searchWrapper}>
            <Input
              type="search"
              placeholder={searchPlaceholder}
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
              Buat Pesanan Baru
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
            />
          ))}
        </div>
      )}

      {/* Bottom Dropdowns Row */}
      {showDropdowns && (
        <div className={styles.bottomRow}>
          <div className={styles.filterGroup}>
            <Dropdown
              label="Status Pesanan"
              value={filters.orderStatus}
              options={orderStatusOptions}
              onChange={(val) => handleFilterUpdate('orderStatus', val)}
            />
          </div>

          <div className={styles.filterGroup}>
            <Dropdown
              label="Status Pembayaran"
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
              onChange={(e) => handleFilterUpdate('startDate', e.target.value)}
            />
          </div>

          <div className={styles.filterGroup}>
            <Input
              label="Sampai Tanggal"
              type="date"
              value={filters.endDate}
              onChange={(e) => handleFilterUpdate('endDate', e.target.value)}
            />
          </div>

          <div className={styles.resetWrapper}>
            <Button
              variant="iconOnly"
              title="Reset Filter"
              onClick={handleReset}
            >
              <RotateCcw size={16} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}