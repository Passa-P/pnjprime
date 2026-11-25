import { useState, useEffect } from 'react';
import { RotateCcw } from 'lucide-react';

import Input from '@/components/ui/Input/Input';
import ChipButton from '@/components/ui/ChipButton/ChipButton';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Button from '@/components/ui/Button/Button';
import apiClient from '@/lib/apiClient';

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
  isAdminRTPU = false,
  source = '',
  onSourceChange,
  onReset,
}) {
  const [jurusanList, setJurusanList] = useState([]);

  useEffect(() => {
    if (!isAdminRTPU) return;

    apiClient
      .get('/master/jurusan')
      .then((res) =>
        setJurusanList(res.data.data.map((j) => ({ value: j, label: j })))
      )
      .catch((err) => console.error('Gagal memuat jurusan:', err));
  }, [isAdminRTPU]);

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

        {isAdminRTPU && (
          <div className={styles.sourceFilter}>
            <Dropdown
              value={source}
              options={jurusanList}
              placeholder="Semua Sumber Data"
              onChange={onSourceChange}
            />
          </div>
        )}

        <Button
          variant="iconOnly"
          title="Reset Filter"
          onClick={onReset}
          className={styles.resetBtn}
        >
          <RotateCcw size={16} />
        </Button>

        <span className={styles.totalText}>{totalSold} Terjual</span>
      </div>
    </div>
  );
}
