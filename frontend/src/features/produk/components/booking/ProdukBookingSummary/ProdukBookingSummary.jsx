import { Tag } from 'lucide-react';
import styles from './ProdukBookingSummary.module.css';
import Card from '@/components/ui/Card/Card';

export default function ProdukBookingSummary({ produk }) {
  if (!produk) return null;

  const produkPrice =
    typeof produk.price === 'number'
      ? produk.price
      : Number(produk.price.replace(/\D/g, ''));

  return (
    <Card className={styles.summaryCard} variant="noBorder">
      <h3>Rincian Bookingan</h3>
      <hr className={styles.divider} />

      <div className={styles.produkRow}>
        <div className={styles.imageBox}>
          <img src={produk.image} alt={produk.name} />
        </div>

        <div className={styles.produkMeta}>
          <h4>{produk.name}</h4>

          <div className={styles.metaBadgeList}>
            {produk.type && (
              <div className={styles.metaBadge}>
                <Tag size={14} className={styles.iconTag} />
                <span className={styles.typeText}>{produk.type}</span>
              </div>
            )}
          </div>
        </div>

        <div className={styles.produkPrice}>{produk.price}</div>
      </div>

      <hr className={styles.divider} />

      <div className={styles.estimationBanner}>
        <span className={styles.estimationLabel}>Estimasi Bookingan</span>
        <span className={styles.estimationPrice}>
          Rp {produkPrice.toLocaleString('id-ID')}
        </span>
      </div>
    </Card>
  );
}
