import { Tag, UserGroup } from 'lucide-react';
import styles from './RoomBookingSummary.module.css';
import Card from '@/components/ui/Card/Card';

export default function RoomBookingSummary({ room }) {
  if (!room) return null;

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

      <div className={styles.estimationBanner}>
        <span className={styles.estimationLabel}>Estimasi Bookingan</span>
        <span className={styles.estimationPrice}>{room.price}</span>
      </div>
    </Card>
  );
}
