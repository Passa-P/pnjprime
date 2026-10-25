import { Tag, UserGroup } from 'lucide-react';
import styles from './RuanganBookingSummary.module.css';
import Card from '@/components/ui/Card/Card';

export default function RuanganBookingSummary({
  ruangan,
  selectedAddons = [],
  showAddons = false,
}) {
  if (!ruangan) return null;

  const ruanganPrice =
    typeof ruangan.price === 'number'
      ? ruangan.price
      : Number(ruangan.price.replace(/\D/g, ''));

  const addonTotal = selectedAddons.reduce(
    (total, addon) => total + addon.totalPrice,
    0
  );

  const totalBooking = ruanganPrice + addonTotal;

  return (
    <Card className={styles.summaryCard} variant="noBorder">
      <h3>Rincian Bookingan</h3>
      <hr className={styles.divider} />

      <div className={styles.ruanganRow}>
        <div className={styles.imageBox}>
          <img src={ruangan.image} alt={ruangan.name} />
        </div>

        <div className={styles.ruanganMeta}>
          <h4>{ruangan.name}</h4>

          <div className={styles.metaBadgeList}>
            {ruangan.type && (
              <div className={styles.metaBadge}>
                <Tag size={14} className={styles.iconTag} />
                <span className={styles.typeText}>{ruangan.type}</span>
              </div>
            )}

            {ruangan.capacity && (
              <div className={styles.metaBadge}>
                <UserGroup size={14} className={styles.iconUsers} />
                <span className={styles.capacityText}>{ruangan.capacity}</span>
              </div>
            )}
          </div>
        </div>

        <div className={styles.ruanganPrice}>{ruangan.price}</div>
      </div>

      <hr className={styles.divider} />

      {showAddons && selectedAddons.length > 0 && (
        <div className={styles.addonSummary}>
          {selectedAddons.map((addon) => (
            <div key={addon.id} className={styles.addonRow}>
              <span className={styles.addonName}>
                {addon.name} x{addon.quantity}
              </span>

              <span className={styles.addonPrice}>
                Rp {addon.totalPrice.toLocaleString('id-ID')}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className={styles.estimationBanner}>
        <span className={styles.estimationLabel}>Estimasi Bookingan</span>
        <span className={styles.estimationPrice}>
          Rp {totalBooking.toLocaleString('id-ID')}
        </span>
      </div>
    </Card>
  );
}
