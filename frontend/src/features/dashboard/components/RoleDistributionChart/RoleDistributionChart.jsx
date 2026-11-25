import { useState } from 'react';

import RoleDistributionChartSkeleton from './RoleDistributionChartSkeleton';
import styles from './RoleDistributionChart.module.css';

export default function RoleDistributionChart({ data = [], loading = false }) {
  const [hoveredItem, setHoveredItem] = useState(null);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;

  let accumulatedOffset = 0;

  if (loading) {
    return <RoleDistributionChartSkeleton />;
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>Distribusi Pengguna Berdasarkan Role</h3>
      </div>

      <div className={styles.chartContainer}>
        {data.length === 0 ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '160px', color: '#9ca3af', fontSize: '13px' }}>
            Belum ada data pengguna untuk ditampilkan.
          </div>
        ) : (
          <svg viewBox="0 0 160 160" className={styles.svgChart}>
            {data.map((item, idx) => {
              const strokeDasharray = `${(item.percentage / 100) * circumference} ${circumference}`;
              const strokeDashoffset = -accumulatedOffset;
              accumulatedOffset += (item.percentage / 100) * circumference;

              return (
                <circle
                  key={idx}
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke={item.color}
                  strokeWidth="20"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className={styles.segment}
                  onMouseEnter={() => setHoveredItem(item)}
                  onMouseLeave={() => setHoveredItem(null)}
                />
              );
            })}
          </svg>
        )}

        {hoveredItem && (
          <div className={styles.tooltip}>
            <strong>{hoveredItem.label}</strong>
            <span>{hoveredItem.count} pengguna ({hoveredItem.percentage}%)</span>
          </div>
        )}
      </div>

      <div className={styles.legendGrid}>
        {data.map((item, idx) => (
          <div key={idx} className={styles.legendItem}>
            <span
              className={styles.colorDot}
              style={{ backgroundColor: item.color }}
            />
            <span className={styles.legendLabel}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
