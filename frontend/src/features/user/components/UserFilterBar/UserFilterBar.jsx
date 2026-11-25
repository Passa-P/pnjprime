import { RotateCcw, Plus } from 'lucide-react';
import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Button from '@/components/ui/Button/Button';
import {
  USER_ROLE_OPTIONS,
  USER_STATUS_OPTIONS,
} from '@/pages/super-admin/UserManagement/userData';
import { ACTIVITY_TYPE_OPTIONS } from '@/pages/super-admin/ActivityLogs/activityLogData';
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
  roleOptions,
  statusOptions,
  activityOptions,
}) {
  const isUser = filterType === 'user';
  const effectiveRoleOptions = roleOptions || USER_ROLE_OPTIONS;
  const effectiveStatusOptions = statusOptions || USER_STATUS_OPTIONS;
  const effectiveActivityOptions = activityOptions || ACTIVITY_TYPE_OPTIONS;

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
            isUser
              ? 'Cari nama, email, atau ID'
              : 'Cari nama, email, atau aktivitas'
          }
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
        />
      </div>

      {/* Filter Row */}
      <div className={styles.filterRow}>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>
            {isUser ? 'Role' : 'Aktivitas'}
          </label>
          <Dropdown
            value={isUser ? filters.role : filters.activity}
            options={isUser ? effectiveRoleOptions : effectiveActivityOptions}
            onChange={(val) =>
              onFilterChange(isUser ? 'role' : 'activity', val)
            }
          />
        </div>

        {isUser && (
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Status</label>
            <Dropdown
              value={filters.status}
              options={effectiveStatusOptions}
              onChange={(val) => onFilterChange('status', val)}
            />
          </div>
        )}

        {isUser ? (
          <div className={styles.filterGroup}>
            <Input
              label="Dibuat Tanggal"
              type="date"
              value={filters.createdDate}
              customInputWrapper={styles.inputWrapper}
              onChange={(e) => onFilterChange('createdDate', e.target.value)}
            />
          </div>
        ) : (
          <>
            <div className={styles.filterGroup}>
              <Input
                label="Dari Tanggal"
                type="date"
                value={filters.startDate}
                customInputWrapper={styles.inputWrapper}
                onChange={(e) => onFilterChange('startDate', e.target.value)}
              />
            </div>

            <div className={styles.filterGroup}>
              <Input
                label="Sampai Tanggal"
                type="date"
                value={filters.endDate}
                customInputWrapper={styles.inputWrapper}
                onChange={(e) => onFilterChange('endDate', e.target.value)}
              />
            </div>
          </>
        )}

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
