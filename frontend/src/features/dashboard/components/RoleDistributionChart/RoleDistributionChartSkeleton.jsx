import parentStyles from './RoleDistributionChart.module.css';
import styles from './RoleDistributionChartSkeleton.module.css';

export default function RoleDistributionChartSkeleton() {
  return (
    <div className={parentStyles.card}>
      <div className={parentStyles.header}>
        <h3>Distribusi Pengguna Berdasarkan Role</h3>
      </div>

      {/* Donut Chart Ring */}
      <div className={parentStyles.chartContainer}>
        <div className={`${styles.shimmer} ${styles.donutRing}`}>
          <div className={styles.donutHole} />
        </div>
      </div>

      {/* Legend Grid (3 Kolom x 7 Item sesuai Role) */}
      <div className={parentStyles.legendGrid}>
        {[1, 2, 3, 4, 5, 6, 7].map((item) => (
          <div key={item} className={parentStyles.legendItem}>
            <div className={`${styles.shimmer} ${styles.dotPlaceholder}`} />
            <div
              className={`${styles.shimmer} ${
                item % 2 === 0 ? styles.labelWide : styles.labelNormal
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}