import { Clock, Trash2 } from 'lucide-react';
import { GoDotFill } from 'react-icons/go';

import Button from '@/components/ui/Button/Button';
import Badge from '@/components/ui/Badge/Badge';
import styles from './CatalogSubmissionTable.module.css';

const STATUS_CONFIG = {
  process: {
    label: 'Proses',
    variant: 'blue',
  },
  verified: {
    label: 'Terverifikasi',
    variant: 'success',
  },
  rejected: {
    label: 'Ditolak',
    variant: 'danger',
  },
};

export default function CatalogSubmissionTable({
  data = [],
  showDelete = false,
  onViewDetail,
  onDelete,
  isInView = false,
  animationDelay = 0,
}) {
  return (
    <div className={styles.tableResponsive}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>NO PRODUK</th>
            <th>PRODUK</th>
            <th>TANGGAL PENGAJUAN</th>
            <th>STATUS</th>
            <th className={styles.right}>AKSI</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => {
            const statusInfo = STATUS_CONFIG[row.status] || {
              label: row.statusLabel || 'Proses',
              variant: 'blue',
            };

            return (
              <tr
                key={row.id}
                className={`${styles.animatedRow} ${
                  isInView ? 'slide-down' : ''
                }`}
                style={{
                  animationDelay: `${animationDelay + index * 0.15}s`,
                }}
              >
                <td className={styles.bold}>{row.noProduk}</td>
                <td>
                  <div className={styles.produkCell}>
                    <img
                      src={row.image}
                      alt={row.title}
                      className={styles.thumb}
                    />
                    <span className={styles.produkTitle}>{row.title}</span>
                  </div>
                </td>
                <td>
                  <div className={styles.dateBadge}>
                    <Clock size={14} color="#1B7EFF" />
                    <span>{row.submissionDate}</span>
                  </div>
                </td>
                <td>
                  <Badge
                    variant={statusInfo.variant}
                    icon={GoDotFill}
                    className={styles.statusPill}
                  >
                    {statusInfo.label}
                  </Badge>
                </td>
                <td>
                  <div className={styles.actionCell}>
                    {showDelete && onDelete && (
                      <Button
                        variant="iconOnly"
                        title="Hapus Ajuan"
                        className={styles.deleteBtn}
                        onClick={() => onDelete?.(row)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    )}
                    <Button
                      variant="subtle"
                      onClick={() => onViewDetail?.(row)}
                    >
                      Detail
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
