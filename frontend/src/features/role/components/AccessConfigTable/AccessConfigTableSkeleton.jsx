import { Fragment } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import Button from '@/components/ui/Button/Button';
import parentStyles from './AccessConfigTable.module.css';
import styles from './AccessConfigTableSkeleton.module.css';

const SKELETON_GROUPS = [
  { id: 'cat-1', rows: 1 },
  { id: 'cat-2', rows: 4 },
  { id: 'cat-3', rows: 3 },
];

export default function AccessConfigTableSkeleton({ roleColumns = 7 }) {
  return (
    <div className={parentStyles.container}>
      {/* Header Tetap Asli */}
      <div className={parentStyles.headerRow}>
        <div className={parentStyles.titleGroup}>
          <h2 className={parentStyles.title}>Konfigurasi Hak Akses</h2>
          <p className={parentStyles.subtitle}>
            Tentukan modul dan fitur yang dapat di akses setiap role.
          </p>
        </div>

        <div className={parentStyles.actionGroup}>
          <Button variant="outlineYellowDarkText" disabled>
            <ArrowLeft size={16} />
            Batal
          </Button>

          <Button variant="blue" disabled>
            <Save size={16} />
            Simpan Perubahan
          </Button>
        </div>
      </div>

      {/* Table Matrix Skeleton */}
      <div className={parentStyles.tableResponsive}>
        <table className={parentStyles.table}>
          <thead>
            <tr>
              <th className={parentStyles.moduleCol}>MODUL & FITUR</th>
              {Array.from({ length: roleColumns }).map((_, idx) => (
                <th key={idx}>
                  <div className={`${styles.shimmer} ${styles.roleHeader}`} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SKELETON_GROUPS.map((group) => (
              <Fragment key={group.id}>
                {/* Category Grouping Row */}
                <tr className={parentStyles.categoryRow}>
                  <td
                    colSpan={roleColumns + 1}
                    className={parentStyles.categoryTitle}
                  >
                    <div
                      className={`${styles.shimmerLight} ${styles.categoryLabel}`}
                    />
                  </td>
                </tr>

                {/* Feature Rows */}
                {Array.from({ length: group.rows }).map((_, rowIdx) => (
                  <tr key={rowIdx} className={parentStyles.featureRow}>
                    <td className={parentStyles.featureNameCell}>
                      <div
                        className={`${styles.shimmer} ${
                          rowIdx % 2 === 0
                            ? styles.featureLabel
                            : styles.featureLabelShort
                        }`}
                      />
                    </td>

                    {Array.from({ length: roleColumns }).map((__, colIdx) => (
                      <td key={colIdx} className={parentStyles.checkCell}>
                        <div className={styles.checkboxCenter}>
                          <div
                            className={`${styles.shimmer} ${styles.checkboxBox}`}
                          />
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Legend Tetap Asli */}
      <div className={parentStyles.footerLegend}>
        <div className={parentStyles.legendGroup}>
          <div className={parentStyles.legendItem}>
            <span
              className={`${parentStyles.legendIndicator} ${parentStyles.activeIndicator}`}
            />
            <span>Memiliki Akses</span>
          </div>

          <div className={parentStyles.legendItem}>
            <span
              className={`${parentStyles.legendIndicator} ${parentStyles.inactiveIndicator}`}
            />
            <span>Tidak Memiliki Akses</span>
          </div>
        </div>

        <span className={parentStyles.disclaimerText}>
          - Perubahan akan segera berlaku setelah tombol Simpan ditekan.
        </span>
      </div>
    </div>
  );
}