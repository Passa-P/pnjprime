import { Clock, Download } from 'lucide-react';

import {
  ORDER_STATUS_CONFIG,
  PAYMENT_STATUS_CONFIG,
} from '@/features/order/constants/orderStatus.constants';

import Badge from '@/components/ui/Badge/Badge';
import Button from '@/components/ui/Button/Button';
import styles from './OrderTable.module.css';

import { generatePath, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';

export default function OrderTable({
  data = [],
  onViewDetail,
  isInView = false,
  animationDelay = 0,
}) {
  const navigate = useNavigate();

  const handleDownload = (row) => {
    navigate(generatePath(ROUTES.INVOICE, { id: row.id }));
  };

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
          {data.map((row, index) => {
            const orderStatus = ORDER_STATUS_CONFIG[row.orderStatus];
            const paymentStatus = PAYMENT_STATUS_CONFIG[row.paymentStatus];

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
                      {row.preOrderDuration && row.preOrderUnit && (
                        <div className={styles.preOrderInfo}>
                          <Clock size={14} />
                          <span>
                            Pre-Order {row.preOrderDuration} {row.preOrderUnit}
                          </span>
                        </div>
                      )}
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
                    variant={orderStatus?.variant}
                    icon={orderStatus?.icon}
                    iconColor={orderStatus?.iconColor}
                  >
                    {orderStatus?.label ?? row.orderStatus}
                  </Badge>
                </td>
                <td>
                  <div className={styles.paymentCell}>
                    <Badge
                      variant={paymentStatus?.variant}
                      icon={paymentStatus?.icon}
                      iconColor={paymentStatus?.iconColor}
                    >
                      {paymentStatus?.label ?? row.paymentStatus}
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
                        title="Download Invoice"
                        className={styles.downloadButton}
                        onClick={() => handleDownload(row)}
                      >
                        <Download size={16} />
                      </Button>
                    )}
                    {row.canPay && (
                      <Button
                        variant="blue"
                        onClick={() => onViewDetail?.(row)}
                      >
                        Bayar
                      </Button>
                    )}
                    {row.canReorder && (
                      <Button
                        variant="outlineBlue"
                        onClick={() => onViewDetail?.(row)}
                      >
                        Pesan Lagi
                      </Button>
                    )}
                    {row.canRate && (
                      <Button
                        variant="outlineYellow"
                        onClick={() => onViewDetail?.(row)}
                      >
                        Nilai Produk
                      </Button>
                    )}
                    {row.canFinish && (
                      <Button
                        variant="orange"
                        onClick={() => onViewDetail?.(row)}
                      >
                        Selesaikan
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
