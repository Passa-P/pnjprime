import { RotateCcw, Plus } from 'lucide-react';
import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Button from '@/components/ui/Button/Button';
import {
  USER_ROLE_OPTIONS,
  USER_STATUS_OPTIONS,
} from '@/pages/super-admin/UserManagement/userData';
import {
  ACTIVITY_TYPE_OPTIONS,
  MODULE_TYPE_OPTIONS,
} from '@/pages/super-admin/ActivityLogs/activityLogData';
import styles from './UserFilterBar.module.css';

export default function UserFilterBar({
  title = 'Daftar Pengguna',
  filters,
  onFilterChange,
  onReset,
  onCreateClick,
  totalUsers = 0,
  showCreateButton = true,
  filterType = 'user', // 'user' | 'activityLog'
}) {
  const isActivityLog = filterType === 'activityLog';

  return (
    <div className={styles.filterWrapper}>
      {/* Header & Total Pill */}
      <div className={styles.headerRow}>
        <h2 className={styles.title}>{title}</h2>
        <span className={styles.totalPill}>
          {totalUsers.toLocaleString('id-ID')} Total
        </span>
      </div>

      {/* Input Search */}
      <div className={styles.searchRow}>
        <Input
          type="search"
          placeholder={
            isActivityLog
              ? 'Cari nama, email, atau aktivitas'
              : 'Cari nama, email, atau ID'
          }
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
        />
      </div>

      {/* Filter Row */}
      <div className={styles.filterRow}>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>
            {isActivityLog ? 'Aktivitas' : 'Role'}
          </label>
          <Dropdown
            value={isActivityLog ? filters.activity : filters.role}
            options={isActivityLog ? ACTIVITY_TYPE_OPTIONS : USER_ROLE_OPTIONS}
            onChange={(val) =>
              onFilterChange(isActivityLog ? 'activity' : 'role', val)
            }
          />
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>
            {isActivityLog ? 'Modul' : 'Status'}
          </label>
          <Dropdown
            value={isActivityLog ? filters.module : filters.status}
            options={isActivityLog ? MODULE_TYPE_OPTIONS : USER_STATUS_OPTIONS}
            onChange={(val) =>
              onFilterChange(isActivityLog ? 'module' : 'status', val)
            }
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

        {showCreateButton && (
          <Button
            variant="blue"
            onClick={onCreateClick}
            className={styles.createBtn}
          >
            <Plus size={18} />
            Buat Pengguna Baru
          </Button>
        )}
      </div>
    </div>
  );
}
