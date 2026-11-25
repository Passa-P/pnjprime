import { Clock, Download, Trash2 } from 'lucide-react';

import { VERIFICATION_STATUS_CONFIG } from '@/features/order/constants/orderStatus.constants';

import Badge from '@/components/ui/Badge/Badge';
import Button from '@/components/ui/Button/Button';
import styles from './LayananVerificationTable.module.css';

export default function LayananVerificationTable({
  data = [],
  onViewDetail,
  showDelete,
  onDelete = false,
  isInView = false,
  animationDelay = 0,
}) {
  return (
    <div className={styles.tableResponsive}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>NO PESANAN</th>
            <th>PRODUK</th>
            <th>TOTAL HARGA</th>
            <th>STATUS</th>
            <th className={styles.right}>AKSI</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => {
            const verificationStatus =
              VERIFICATION_STATUS_CONFIG[row.verificationStatus];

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
                <td className={styles.bold}>{row.bookingNo}</td>
                <td>
                  <div className={styles.produkCell}>
                    <img
                      src={row.image}
                      alt={row.title}
                      className={styles.thumb}
                    />
                    <div className={styles.produkDetails}>
                      <span className={styles.produkTitle}>{row.title}</span>
                      <span className={styles.produkLoc}>{row.location}</span>
                      <div className={styles.scheduleBadge}>
                        <Clock size={12} color="var(--color-blue)" />
                        <span>{row.schedule}</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className={styles.bold}>{row.totalPrice}</td>
                <td>
                  <Badge
                    variant={verificationStatus?.variant}
                    icon={verificationStatus?.icon}
                    iconColor={verificationStatus?.iconColor}
                  >
                    {verificationStatus?.label ?? row.verificationStatus}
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
                    {row.canDownload && (
                      <Button
                        variant="iconOnly"
                        title="Download"
                        className={styles.downloadButton}
                      >
                        <Download size={16} />
                      </Button>
                    )}
                    {row.canViewDetail && (
                      <Button
                        variant="subtle"
                        onClick={() => onViewDetail?.(row)}
                      >
                        Detail
                      </Button>
                    )}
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
