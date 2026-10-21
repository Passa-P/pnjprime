import { Tag, UserGroup } from 'lucide-react';
import styles from './RoomBookingSummary.module.css';
import Card from '@/components/ui/Card/Card';

export default function RoomBookingSummary({
  room,
  selectedAddons = [],
  showAddons = false,
}) {
  if (!room) return null;

  const roomPrice =
    typeof room.price === 'number'
      ? room.price
      : Number(room.price.replace(/\D/g, ''));

  const addonTotal = selectedAddons.reduce(
    (total, addon) => total + addon.totalPrice,
    0
  );

  const totalBooking = roomPrice + addonTotal;

  return (
    <Card className={styles.summaryCard}>
      <h3>Rincian Bookingan</h3>
      <hr className={styles.divider} />

      <div className={styles.roomRow}>
        <div className={styles.imageBox}>
          <img src={room.image} alt={room.name} />
        </div>

        <div className={styles.roomMeta}>
          <h4>{room.name}</h4>

          <div className={styles.metaBadgeList}>
            {room.type && (
              <div className={styles.metaBadge}>
                <Tag size={14} className={styles.iconTag} />
                <span className={styles.typeText}>{room.type}</span>
              </div>
            )}

            {room.capacity && (
              <div className={styles.metaBadge}>
                <UserGroup size={14} className={styles.iconUsers} />
                <span className={styles.capacityText}>{room.capacity}</span>
              </div>
            )}
          </div>
        </div>

        <div className={styles.roomPrice}>{room.price}</div>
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
