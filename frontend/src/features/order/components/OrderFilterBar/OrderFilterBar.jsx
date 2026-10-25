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
  jurusan: 'all',
  capacity: 'all',
  orderStatus: 'all',
  paymentStatus: 'all',
  startDate: '',
  endDate: '',
};

const orderStatusOptions = [
  { value: 'all', label: 'Semua Status' },
  { value: 'waiting', label: 'Menunggu Persetujuan' },
  { value: 'approved', label: 'Disetujui / Proses' },
  { value: 'rejected', label: 'Ditolak' },
  { value: 'canceled', label: 'Dibatalkan' },
  { value: 'done', label: 'Selesai' },
];

const paymentStatusOptions = [
  { value: 'all', label: 'Semua Status' },
  { value: 'waiting', label: 'Menunggu Pembayaran' },
  { value: 'paid', label: 'Lunas' },
  { value: 'failed', label: 'Gagal' },
  { value: 'expired', label: 'Kadaluarsa' },
];

const produkCategoryOptions = [
  { value: 'all', label: 'Semua Kategori Produk' },
  { value: 'lab', label: 'Peralatan Laboratorium' },
  { value: 'ruangan', label: 'Ruang Rapat & Aula' },
];

const produkTypeOptions = [
  { value: 'all', label: 'Semua Jenis Produk' },
  { value: 'sell', label: 'Dijual' },
  { value: 'rent', label: 'Disewakan' },
];

const catalogJurusanOptions = [
  { value: 'all', label: 'Semua Jurusan' },
  { value: 'informatika', label: 'Teknik Informatika' },
  { value: 'sipil', label: 'Teknik Sipil' },
  { value: 'elektro', label: 'Teknik Elektro' },
  { value: 'mesin', label: 'Teknik Mesin' },
  { value: 'tmj', label: 'Teknik Multimedia Jaringan' },
];

const produkStatusOptions = [
  { value: 'all', label: 'Semua Status Produk' },
  { value: 'ready', label: 'Siap Jual' },
  { value: 'warning', label: 'Stok Menipis' },
  { value: 'empty', label: 'Habis' },
];

const ruanganTypeOptions = [
  { value: 'all', label: 'Semua Jenis Ruangan' },
  { value: 'meeting', label: 'Ruang Rapat' },
  { value: 'hall', label: 'Aula' },
];

const roomCapacityOptions = [
  { value: 'all', label: 'Semua Kapasitas' },
  { value: '1-10', label: '1–10 Orang' },
  { value: '11-20', label: '11–20 Orang' },
  { value: '21-50', label: '21–50 Orang' },
  { value: '51+', label: 'Lebih dari 50 Orang' },
];

const jasaCategoryOptions = [
  { value: 'all', label: 'Semua Jenis Jasa' },
  { value: 'consultation', label: 'Konsultasi' },
  { value: 'testing', label: 'Pengujian' },
];

const categories = [
  { id: 'all', label: 'Semua' },
  { id: 'ruangan', label: 'Ruangan' },
  { id: 'produk', label: 'Produk' },
  { id: 'produk-pengujian', label: 'Produk Pengujian' },
  { id: 'jasa', label: 'Layanan Jasa' },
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
  totalCatalog,
  totalSubmission,
  searchPlaceholder = 'Cari nomor booking, ruangan, produk',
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

  const getCatalogFilters = () => {
    switch (selectedRadioValue) {
      case 'produk':
        return [
          {
            key: 'category',
            label: 'Kategori Produk',
            options: produkCategoryOptions,
          },
          {
            key: 'status',
            label: 'Status Produk',
            options: produkStatusOptions,
          },
          {
            key: 'jurusan',
            label: 'Jurusan',
            options: catalogJurusanOptions,
          },
          {
            key: 'type',
            label: 'Jenis Produk',
            options: produkTypeOptions,
          },
        ];

      case 'ruangan':
        return [
          {
            key: 'type',
            label: 'Jenis Ruangan',
            options: ruanganTypeOptions,
          },
          {
            key: 'capacity',
            label: 'Kapasitas',
            options: roomCapacityOptions,
          },
        ];

      case 'jasa':
        return [
          {
            key: 'jurusan',
            label: 'Jurusan',
            options: catalogJurusanOptions,
          },
          {
            key: 'type',
            label: 'Jenis Jasa',
            options: jasaCategoryOptions,
          },
        ];

      default:
        return [];
    }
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
            <span className={styles.totalCatalog}>{totalSubmission} katalog</span>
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
              {getCatalogFilters().map((filter) => (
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
