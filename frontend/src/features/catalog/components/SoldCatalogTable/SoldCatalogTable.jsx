import { Clock } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import Badge from '@/components/ui/Badge/Badge';
import styles from './SoldCatalogTable.module.css';

export default function SoldCatalogTable({
  data = [],
  onViewCatalog,
  isInView,
  animationDelay = 0,
  isAdminRTPU = false,
}) {
  return (
    <div className={styles.tableResponsive}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>NO PRODUK</th>
            <th>PRODUK</th>
            <th>TANGGAL TERBIT PRODUK</th>
            {isAdminRTPU && <th>SUMBER KATALOG</th>}
            <th className={styles.center}>TERJUAL</th>
            <th className={styles.right}>AKSI</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr
              key={row.id}
              className={`${styles.animationItem} ${
                isInView ? 'slide-down' : ''
              }`}
              style={{
                animationDelay: `${animationDelay + index * 0.1}s`,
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
                  <span>{row.publishedDate}</span>
                </div>
              </td>

              {isAdminRTPU && (
                <td>
                  <Badge variant="blue">{row.sourceCatalog || '-'}</Badge>
                </td>
              )}

              <td className={`${styles.bold} ${styles.center}`}>
                {row.soldCount}
              </td>
              <td>
                <div className={styles.actionCell}>
                  <Button variant="subtle" onClick={() => onViewCatalog?.(row)}>
                    Lihat katalog
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
