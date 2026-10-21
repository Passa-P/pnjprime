import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import { TbShoppingBag } from 'react-icons/tb';

import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import QuantitySelector from '@/components/ui/QuantitySelector/QuantitySelector';

import styles from './ProductDetailSummary.module.css';

export default function ProductDetailSummary({
  name,
  orders,
  price,
  offeringsType,
  onOrder,
}) {
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const handleOrder = () => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN, {
        state: {
          from: {
            pathname: location.pathname,
            search: location.search,
            hash: location.hash,
          },
        },
      });
      return;
    }

    onOrder?.(quantity);
  };

  return (
    <Card className={styles.summaryCard}>
      <h2>{name}</h2>

      <div className={styles.orderMeta}>
        <span>
          {orders}{' '}
          {offeringsType === 'productBooking' ? 'Digunakan' : 'Dipesan'}
        </span>
        <TbShoppingBag size={16} className={styles.iconMeta} />
      </div>

      <hr className={styles.divider} />

      <div className={styles.priceTag}>{price}</div>

      {offeringsType === 'productOrder' && (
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
        onClick={handleOrder}
      >
        {!isAuthenticated
          ? offeringsType === 'productBooking'
            ? 'Login untuk Booking'
            : 'Login untuk Pesan'
          : offeringsType === 'productBooking'
            ? 'Booking Sekarang'
            : 'Pesan Sekarang'}
      </Button>
    </Card>
  );
}
