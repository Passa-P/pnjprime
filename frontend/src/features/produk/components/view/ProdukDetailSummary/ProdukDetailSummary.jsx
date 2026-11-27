import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import {
  Clock,
  Tag,
  GraduationCap,
  Banknote,
  MessageCircleMore,
} from 'lucide-react';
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
  availabilityStatus = null,
  type,
  department,
  preOrderDuration = 0,
  preOrderUnit = 'hari',
}) {
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  const isCustomer = user?.role === 'customer';
  const isCustom = /custom/i.test(availabilityStatus || '');
  const isBooking = layananType === 'produkBooking';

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

    if (!isCustomer) return;

    onOrder?.(quantity);
  };

  const buttonLabel = !isAuthenticated
    ? isBooking
      ? 'Login untuk Booking'
      : 'Login untuk Pesan'
    : !isCustomer
      ? 'Khusus Customer'
      : isBooking
        ? 'Booking Sekarang'
        : 'Pesan Sekarang';

  return (
    <Card className={styles.summaryCard} variant="noBorder">
      <h2>{name}</h2>

      <div className={styles.orderMeta}>
        <span>
          {orders} {isBooking ? 'Digunakan' : 'Dipesan'}
        </span>
        <TbShoppingBag size={16} className={styles.iconMeta} />
      </div>

      <hr className={styles.divider} />

      {layananType === 'produkOrder' &&
        (isCustom ? (
          <>
            <div className={styles.infoSection}>
              <div className={styles.infoRow}>
                <div className={styles.iconBox}>
                  <Tag size={16} />
                </div>
                <span className={styles.infoText}>{type}</span>
              </div>

              <div className={styles.infoRow}>
                <div className={styles.iconBox}>
                  <GraduationCap size={16} />
                </div>
                <span className={styles.infoText}>{department}</span>
              </div>
            </div>

            {Number(preOrderDuration) > 0 && (
              <div className={styles.preOrderInfo}>
                <Clock size={15} />
                <span>Pre-Order {preOrderDuration} {preOrderUnit}</span>
              </div>
            )}

            <div className={styles.priceNoticeBox}>
              <div className={styles.priceIconBox}>
                <Banknote size={16} />
              </div>
              <span>Harga ditentukan setelah konsultasi kebutuhan produk</span>
            </div>
          </>
        ) : (
          <>
            <div className={styles.priceTag}>{price}</div>

            {/pre/i.test(availabilityStatus || '') && (
              <div className={styles.preOrderInfo}>
                <Clock size={15} />
                <span>
                  Pre-Order
                  {Number(preOrderDuration) > 0
                    ? ` ${preOrderDuration} ${preOrderUnit}`
                    : ''}
                </span>
              </div>
            )}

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
        ))}

      <Button
        variant="yellowDarkText"
        className={styles.buyButton}
        onClick={handleOrder}
        disabled={isAuthenticated && !isCustomer}
      >
        {isCustom ? (
          !isAuthenticated ? (
            'Login untuk Konsultasi'
          ) : !isCustomer ? (
            'Khusus Customer'
          ) : (
            <>
              <MessageCircleMore size={18} />
              Konsultasi Sekarang
            </>
          )
        ) : (
          buttonLabel
        )}
      </Button>
    </Card>
  );
}
