import { TbShoppingBag } from 'react-icons/tb';
import Button from '@/components/ui/Button/Button';
import styles from './ProductDetailSummary.module.css';

export default function ProductDetailSummary({ name, orders, price, onOrder }) {
  return (
    <div className={styles.summaryCard}>
      <h2>{name}</h2>

      <div className={styles.orderMeta}>
        <span>{orders}</span>
        <TbShoppingBag size={16} className={styles.iconMeta} />
      </div>

      <div className={styles.priceTag}>{price}</div>

      {/* Placeholder QuantityInput UI Component */}
      <div className={styles.quantityRow}>
        <span className={styles.quantityLabel}>Kuantitas</span>
        <div className={styles.placeholderInline}>[QuantityInput: - 1 +]</div>
      </div>

      <Button variant="yellowDarkText" className={styles.buyButton} onClick={onOrder}>
        Pesan Sekarang
      </Button>
    </div>
  );
}
