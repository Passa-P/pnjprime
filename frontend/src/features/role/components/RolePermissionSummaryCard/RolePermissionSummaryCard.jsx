import { ArrowUpRight } from 'lucide-react';
import Button from '@/components/ui/Button/Button';
import styles from './RolePermissionSummaryCard.module.css';

export default function RolePermissionSummaryCard({
  summaryData = [],
  onConfigureAccess,
}) {
  return (
    <div className={styles.card}>
      <div className={styles.headerRow}>
        <div className={styles.titleGroup}>
          <h3 className={styles.title}>Ringkasan Permission</h3>
          <p className={styles.subtitle}>
            Daftar modul yang akan diwarisi oleh role baru ini.
          </p>
        </div>

        <Button
          type="button"
          variant="teal"
          className={styles.actionBtn}
          onClick={onConfigureAccess}
        >
          Atur Hak Akses Lengkap
          <ArrowUpRight size={16} />
        </Button>
      </div>

      <div className={styles.gridContainer}>
        {summaryData.map((item) => (
          <div key={item.category} className={styles.summaryItem}>
            <span className={styles.categoryTitle}>{item.category}</span>
            <div className={styles.accessBadge}>
              <span className={styles.dot}>●</span>
              <span className={styles.countText}>
                {item.selectedCount}/{item.totalCount} Akses Terpilih
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}