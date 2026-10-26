import { RotateCcw, Plus } from 'lucide-react';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Button from '@/components/ui/Button/Button';
import {
  USER_ROLE_OPTIONS,
  USER_STATUS_OPTIONS,
} from '@/pages/super-admin/UserManagement/userData';
import styles from './UserFilterBar.module.css';

export default function UserFilterBar({
  filters,
  onFilterChange,
  onReset,
  onCreateClick,
  totalUsers = 0,
}) {
  return (
    <div className={styles.filterWrapper}>
      {/* Header & Total Pill */}
      <div className={styles.headerRow}>
        <h2 className={styles.title}>Daftar Pengguna</h2>
        <span className={styles.totalPill}>
          {totalUsers.toLocaleString('id-ID')} Total
        </span>
      </div>

      {/* Input Search */}
      <div className={styles.searchRow}>
        <Input
          type="search"
          placeholder="Cari nama, email, atau ID"
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
        />
      </div>

      {/* Filter Row */}
      <div className={styles.filterRow}>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Role</label>
          <Dropdown
            value={filters.role}
            options={USER_ROLE_OPTIONS}
            onChange={(val) => onFilterChange('role', val)}
          />
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Status</label>
          <Dropdown
            value={filters.status}
            options={USER_STATUS_OPTIONS}
            onChange={(val) => onFilterChange('status', val)}
          />
        </div>

        <div className={styles.filterGroup}>
          <Input
            label="Dari Tanggal"
            type="date"
            value={filters.startDate}
            customInputWrapper={styles.inputWrapper}
            onChange={(e) => onFilterChange('startDate', e.target.value)}
          />
        </div>

        <Button
          variant="iconOnly"
          title="Reset Filter"
          onClick={onReset}
          className={styles.resetBtn}
        >
          <RotateCcw size={16} />
        </Button>

        <Button
          variant="blue"
          onClick={onCreateClick}
          className={styles.createBtn}
        >
          <Plus size={18} />
          Buat Pengguna Baru
        </Button>
      </div>
    </div>
  );
}
