import { Calendar, Download } from 'lucide-react';

import Badge from '@/components/ui/Badge/Badge';
import Button from '@/components/ui/Button/Button';
import styles from './OrderTable.module.css';

export default function OrderTable({ data = [], onViewDetail }) {
  return (
    <div className={styles.tableResponsive}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>NO PESANAN</th>
            <th>PRODUK</th>
            <th>TOTAL HARGA</th>
            <th>STATUS</th>
            <th>PEMBAYARAN</th>
            <th className={styles.right}>AKSI</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id}>
              <td className={styles.bold}>{row.bookingNo}</td>
              <td>
                <div className={styles.productCell}>
                  <img
                    src={row.image}
                    alt={row.title}
                    className={styles.thumb}
                  />
                  <div className={styles.productDetails}>
                    <span className={styles.productTitle}>{row.title}</span>
                    <span className={styles.productLoc}>{row.location}</span>
                    <div className={styles.scheduleBadge}>
                      <Calendar size={12} color="var(--color-blue)" />
                      <span>{row.schedule}</span>
                    </div>
                  </div>
                </div>
              </td>
              <td className={styles.bold}>{row.totalPrice}</td>
              <td>
                <Badge
                  variant={row.statusVariant}
                  icon={row.statusIcon}
                  iconColor={row.statusIconColor && (row.statusIconColor || '')}
                >
                  {row.statusText}
                </Badge>
              </td>
              <td>
                <div className={styles.paymentCell}>
                  <Badge
                    variant={row.paymentVariant}
                    icon={row.paymentIcon}
                    iconColor={row.paymentIconColor && (row.paymentIconColor || '')}
                  >
                    {row.paymentStatus}
                  </Badge>
                  <span className={styles.bankLabel}>{row.bankName}</span>
                  <span className={styles.accountNo}>{row.accountNo}</span>
                </div>
              </td>
              <td>
                <div className={styles.actionCell}>
                  {row.canDownload && (
                    <Button
                      variant="iconOnly"
                      title="Download"
                      className={styles.downloadButton}
                    >
                      <Download size={16} />
                    </Button>
                  )}
                  {row.canPay && <Button variant="blue" >Bayar</Button>}
                  {row.canReorder && (
                    <Button variant="outlineBlue">Pesan Lagi</Button>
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
          ))}
        </tbody>
      </table>
    </div>
  );
}
