import { Tag, UserGroup } from 'lucide-react';
import styles from './ProductBookingSummary.module.css';
import Card from '@/components/ui/Card/Card';

export default function ProductBookingSummary({
  product,
}) {
  if (!product) return null;

  const productPrice =
    typeof product.price === 'number'
      ? product.price
      : Number(product.price.replace(/\D/g, ''));

  return (
    <Card className={styles.summaryCard}>
      <h3>Rincian Bookingan</h3>
      <hr className={styles.divider} />

      <div className={styles.productRow}>
        <div className={styles.imageBox}>
          <img src={product.image} alt={product.name} />
        </div>

        <div className={styles.productMeta}>
          <h4>{product.name}</h4>

          <div className={styles.metaBadgeList}>
            {product.type && (
              <div className={styles.metaBadge}>
                <Tag size={14} className={styles.iconTag} />
                <span className={styles.typeText}>{product.type}</span>
              </div>
            )}
          </div>
        </div>

        <div className={styles.productPrice}>{product.price}</div>
      </div>

      <hr className={styles.divider} />

      <div className={styles.estimationBanner}>
        <span className={styles.estimationLabel}>Estimasi Bookingan</span>
        <span className={styles.estimationPrice}>
          Rp {productPrice.toLocaleString('id-ID')}
        </span>
      </div>
    </Card>
  );
}
