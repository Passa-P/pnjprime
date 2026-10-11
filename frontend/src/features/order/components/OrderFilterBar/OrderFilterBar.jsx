import { useState } from 'react';
import { RotateCcw, Plus } from 'lucide-react';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Button from '@/components/ui/Button/Button';
import styles from './OrderFilterBar.module.css';

const initialFilters = {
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

export default function OrderFilterBar() {
  const [filters, setFilters] = useState(initialFilters);

  const handleReset = () => {
    setFilters(initialFilters);
  };

  return (
    <div className={styles.filterWrapper}>
      <div className={styles.topRow}>
        <div className={styles.searchWrapper}>
          <Input
            type="search"
            placeholder="Cari nomor booking, ruangan, produk"
          />
        </div>
        <Button variant="blue" className={styles.buttonOrder}>
          <Plus size={18} />
          Buat Pesanan Baru
        </Button>
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.filterGroup}>
          <Dropdown
            label="Status Pesanan"
            value={filters.orderStatus}
            options={orderStatusOptions}
            onChange={(value) =>
              setFilters((prev) => ({ ...prev, orderStatus: value }))
            }
          />
        </div>

        <div className={styles.filterGroup}>
          <Dropdown
            label="Status Pembayaran"
            value={filters.paymentStatus}
            options={paymentStatusOptions}
            onChange={(value) =>
              setFilters((prev) => ({ ...prev, paymentStatus: value }))
            }
          />
        </div>

        <div className={styles.filterGroup}>
          <Input
            label="Dari Tanggal"
            type="date"
            value={filters.startDate}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, startDate: e.target.value }))
            }
          />
        </div>

        <div className={styles.filterGroup}>
          <Input
            label="Sampai Tanggal"
            type="date"
            value={filters.endDate}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, endDate: e.target.value }))
            }
          />
        </div>

        <div className={styles.resetWrapper}>
          <Button variant="iconOnly" title="Reset Filter" onClick={handleReset}>
            <RotateCcw size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
