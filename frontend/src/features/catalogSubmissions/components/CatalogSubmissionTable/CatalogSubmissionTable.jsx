import { Clock } from 'lucide-react';
import Button from '@/components/ui/Button/Button';
import styles from './CatalogSubmissionTable.module.css';

export default function CatalogSubmissionTable({ data = [], onViewDetail }) {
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
          {data.map((row) => (
            <tr key={row.id}>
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
                  <Clock size={14} color="#0F9D96" />
                  <span>{row.submissionDate}</span>
                </div>
              </td>
              <td>
                <span className={styles.statusPill}>● {row.statusLabel}</span>
              </td>
              <td>
                <div className={styles.actionCell}>
                  <Button variant="subtle" onClick={() => onViewDetail?.(row)}>
                    Detail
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
