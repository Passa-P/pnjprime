import { TrendingUp } from 'lucide-react';
import styles from './MarginSummaryCard.module.css';

export default function MarginSummaryCard({
  totalRevenue = 'Rp 0',
  totalProfit = 'Rp 0',
  marginPercentage = '0%',
  subtext = 'Bulan ini belum ada transaksi',
}) {
  return (
    <div className={styles.summaryCard}>
      <div className={styles.metricGroup}>
        <div className={styles.iconWrapper}>
          <TrendingUp size={20} color="#FFFFFF" />
        </div>
        <div className={styles.info}>
          <span className={styles.label}>Total Penghasilan</span>
          <span className={styles.value}>{totalRevenue}</span>
          <span className={styles.subtext}>{subtext}</span>
        </div>
      </div>

      <div className={styles.metricGroup}>
        <div className={styles.iconWrapper}>
          <TrendingUp size={20} color="#FFFFFF" />
        </div>
        <div className={styles.info}>
          <span className={styles.label}>Total Keuntungan Bersih</span>
          <span className={styles.value}>{totalProfit}</span>
        </div>
      </div>

      <div className={styles.marginGroup}>
        <span className={styles.marginLabel}>Persentase Margin:</span>
        <span className={styles.marginBadge}>{marginPercentage}</span>
      </div>
    </div>
  );
}