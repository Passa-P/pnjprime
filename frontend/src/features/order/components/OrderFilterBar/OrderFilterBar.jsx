import { useState } from 'react';
import { RotateCcw, Plus } from 'lucide-react';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Button from '@/components/ui/Button/Button';
import ChipButton from '@/components/ui/ChipButton/ChipButton';
import RadioCard from '@/components/ui/RadioCard/RadioCard';
import styles from './OrderFilterBar.module.css';

const initialFilters = {
  search: '',
  category: 'all',
  type: 'all',
  status: 'all',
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

const defaultProdukCategoryOptions = [
  { value: 'all', label: 'Semua Kategori Produk' },
  { value: 'lab', label: 'Peralatan Laboratorium' },
  { value: 'ruangan', label: 'Ruang Rapat & Aula' },
];

const defaultProdukTypeOptions = [
  { value: 'all', label: 'Semua Jenis Produk' },
  { value: 'sell', label: 'Dijual' },
  { value: 'rent', label: 'Disewakan' },
];

const defaultProdukStatusOptions = [
  { value: 'all', label: 'Semua Status Produk' },
  { value: 'ready', label: 'Siap Jual' },
  { value: 'warning', label: 'Stok Menipis' },
  { value: 'empty', label: 'Habis' },
];

const defaultRuanganCategoryOptions = [
  { value: 'all', label: 'Semua Kategori Ruangan' },
  { value: 'meeting', label: 'Ruang Rapat' },
  { value: 'hall', label: 'Aula' },
];

const defaultRuanganTypeOptions = [
  { value: 'all', label: 'Semua Jenis Ruangan' },
  { value: 'indoor', label: 'Indoor' },
  { value: 'outdoor', label: 'Outdoor' },
];

const defaultRuanganStatusOptions = [
  { value: 'all', label: 'Semua Status' },
  { value: 'available', label: 'Tersedia' },
  { value: 'unavailable', label: 'Tidak Tersedia' },
];

const defaultJasaCategoryOptions = [
  { value: 'all', label: 'Semua Kategori Jasa' },
  { value: 'consultation', label: 'Konsultasi' },
  { value: 'testing', label: 'Pengujian' },
];

const defaultJasaTypeOptions = [
  { value: 'all', label: 'Semua Jenis Jasa' },
  { value: 'onsite', label: 'Di Tempat' },
  { value: 'online', label: 'Online' },
];

const defaultJasaStatusOptions = [
  { value: 'all', label: 'Semua Status' },
  { value: 'active', label: 'Aktif' },
  { value: 'inactive', label: 'Tidak Aktif' },
];

const defaultCategories = [
  { id: 'all', label: 'Semua' },
  { id: 'ruangan', label: 'Ruangan' },
  { id: 'produk', label: 'Produk' },
];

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
  searchPlaceholder = 'Cari nomor booking, ruangan, produk',
  categories = defaultCategories,
  orderStatusOptions = defaultOrderStatusOptions,
  paymentStatusOptions = defaultPaymentStatusOptions,
  produkCategoryOptions = defaultProdukCategoryOptions,
  produkTypeOptions = defaultProdukTypeOptions,
  produkStatusOptions = defaultProdukStatusOptions,
  ruanganCategoryOptions = defaultRuanganCategoryOptions,
  ruanganTypeOptions = defaultRuanganTypeOptions,
  ruanganStatusOptions = defaultRuanganStatusOptions,
  jasaCategoryOptions = defaultJasaCategoryOptions,
  jasaTypeOptions = defaultJasaTypeOptions,
  jasaStatusOptions = defaultJasaStatusOptions,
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
    setActiveCategory('all');
    onFilterChange?.(initialFilters);
    onCategoryChange?.('all');
  };

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    onCategoryChange?.(categoryId);
  };

  // Catalog filter options
  const getCategoryOptions = () => {
    if (selectedRadioValue === 'ruangan') return ruanganCategoryOptions;
    if (selectedRadioValue === 'jasa') return jasaCategoryOptions;

    return produkCategoryOptions;
  };

  const getTypeOptions = () => {
    if (selectedRadioValue === 'ruangan') return ruanganTypeOptions;
    if (selectedRadioValue === 'jasa') return jasaTypeOptions;

    return produkTypeOptions;
  };

  const getStatusOptions = () => {
    if (selectedRadioValue === 'ruangan') return ruanganStatusOptions;
    if (selectedRadioValue === 'jasa') return jasaStatusOptions;

    return produkStatusOptions;
  };

  // Catalog filter labels
  const getCategoryLabel = () => {
    if (selectedRadioValue === 'ruangan') return 'Kategori Ruangan';
    if (selectedRadioValue === 'jasa') return 'Kategori Jasa';

    return 'Kategori Produk';
  };

  const getTypeLabel = () => {
    if (selectedRadioValue === 'ruangan') return 'Jenis Ruangan';
    if (selectedRadioValue === 'jasa') return 'Jenis Jasa';

    return 'Jenis Produk';
  };

  const getStatusLabel = () => {
    if (selectedRadioValue === 'ruangan') return 'Status Ruangan';
    if (selectedRadioValue === 'jasa') return 'Status Jasa';

    return 'Status Produk';
  };

  if (variant === 'adminApproval') {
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
            />
          ))}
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
            <>
              {/* Dropdown 1: Kategori */}
              <div className={styles.filterGroup}>
                <Dropdown
                  label={getCategoryLabel()}
                  value={filters.category}
                  options={getCategoryOptions()}
                  onChange={(val) => handleFilterUpdate('category', val)}
                />
              </div>

              {/* Dropdown 2: Jenis */}
              <div className={styles.filterGroup}>
                <Dropdown
                  label={getTypeLabel()}
                  value={filters.type}
                  options={getTypeOptions()}
                  onChange={(val) => handleFilterUpdate('type', val)}
                />
              </div>

              {/* Dropdown 3: Status */}
              <div className={styles.filterGroup}>
                <Dropdown
                  label={getStatusLabel()}
                  value={filters.status}
                  options={getStatusOptions()}
                  onChange={(val) => handleFilterUpdate('status', val)}
                />
              </div>
            </>
          ) : (
            <>
              {/* Dropdown 1: Status Pesanan */}
              <div className={styles.filterGroup}>
                <Dropdown
                  label="Semua Status Pesanan"
                  value={filters.orderStatus}
                  options={orderStatusOptions}
                  onChange={(val) => handleFilterUpdate('orderStatus', val)}
                />
              </div>

              {/* Dropdown 2: Status Pembayaran */}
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
            >
              <RotateCcw size={16} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
