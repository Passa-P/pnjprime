import { useNavigate } from 'react-router-dom';

import { Building2, UserGroup } from 'lucide-react';
import Card from '@/components/ui/Card/Card';
import { ROUTES } from '@/constants/routes.constants';
import styles from './RoomCard.module.css';

export default function RoomCard({ item }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(ROUTES.ROOM_DETAIL.replace(':id', item.id));
  };

  return (
    <Card variant="default" className={styles.roomCard} onClick={handleClick}>
      {/* Image & Badges */}
      <div className={styles.imageWrapper}>
        <img src={item.image} alt={item.name} className={styles.roomImage} />

        <div className={styles.badgeWrapper}>
          <span className={styles.badgeType}>{item.type}</span>
        </div>
      </div>

      {/* Room Info */}
      <div className={styles.roomInfo}>
        <h3>{item.name}</h3>

        <div className={styles.metaRow}>
          <Building2 size={14} className={styles.metaIcon} />
          <span>{item.category}</span>
        </div>

        <div className={styles.metaRow}>
          <UserGroup size={14} className={styles.metaIcon} />
          <span>{item.capacity}</span>
        </div>

        {/* Price & Orders */}
        <div className={styles.priceRow}>
          <span className="price">{item.price}</span>
          <span className={styles.orders}>{item.orders}</span>
        </div>

        {/* Description */}
        <p className={styles.description}>{item.description}</p>
      </div>
    </Card>
  );
}
