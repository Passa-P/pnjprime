import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import { TbShoppingBag } from 'react-icons/tb';

import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import QuantitySelector from '@/components/ui/QuantitySelector/QuantitySelector';

import styles from './ProdukDetailSummary.module.css';

export default function ProdukDetailSummary({
  name,
  orders,
  price,
  stock,
  layananType,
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
    <Card className={styles.summaryCard} variant="noBorder">
      <h2>{name}</h2>

      <div className={styles.orderMeta}>
        <span>
          {orders} {layananType === 'produkBooking' ? 'Digunakan' : 'Dipesan'}
        </span>
        <TbShoppingBag size={16} className={styles.iconMeta} />
      </div>

      <hr className={styles.divider} />

      <div className={styles.priceTag}>{price}</div>

      {layananType === 'produkOrder' && (
        <>
          <div className={styles.quantityRow}>
            <span className={styles.quantityLabel}>Stok: {stock}</span>
          </div>

          <div className={styles.quantityRow}>
            <span className={styles.quantityLabel}>Kuantitas</span>

            <QuantitySelector
              value={quantity}
              min={1}
              max={5}
              onChange={setQuantity}
            />
          </div>
        </>
      )}

      <Button
        variant="yellowDarkText"
        className={styles.buyButton}
        onClick={handleOrder}
      >
        {!isAuthenticated
          ? layananType === 'produkBooking'
            ? 'Login untuk Booking'
            : 'Login untuk Pesan'
          : layananType === 'produkBooking'
            ? 'Booking Sekarang'
            : 'Pesan Sekarang'}
      </Button>
    </Card>
  );
}
