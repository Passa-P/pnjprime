import { useState } from 'react';
import { TbShoppingBag } from 'react-icons/tb';

import Button from '@/components/ui/Button/Button';
import QuantitySelector from '@/components/ui/QuantitySelector/QuantitySelector';

import styles from './ProductDetailSummary.module.css';

export default function ProductDetailSummary({
  name,
  orders,
  price,
  serviceType,
  onOrder,
}) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className={styles.summaryCard}>
      <h2>{name}</h2>

      <div className={styles.orderMeta}>
        <span>
          {orders} {serviceType === 'booking' ? 'Digunakan' : 'Dipesan'}
        </span>
        <TbShoppingBag size={16} className={styles.iconMeta} />
      </div>

      <div className={styles.priceTag}>{price}</div>

      {serviceType === 'purchase' && (
        <div className={styles.quantityRow}>
          <span className={styles.quantityLabel}>Kuantitas</span>

          <QuantitySelector
            value={quantity}
            min={1}
            max={5}
            onChange={setQuantity}
          />
        </div>
      )}

      <Button
        variant="yellowDarkText"
        className={styles.buyButton}
        onClick={onOrder}
      >
        {serviceType === 'booking' ? 'Booking Sekarang' : 'Pesan Sekarang'}
      </Button>
    </div>
  );
}
