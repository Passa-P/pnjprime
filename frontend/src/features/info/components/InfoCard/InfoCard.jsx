import { useNavigate } from 'react-router-dom';

import { CalendarDays, Clock4 } from 'lucide-react';
import Card from '@/components/ui/Card/Card';
import { ROUTES } from '@/constants/routes.constants';
import styles from './InfoCard.module.css';

export default function InfoCard({ info }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(ROUTES.INFO.replace(':id', info.id));
  };

  return (
    <Card variant="default" className={styles.infoCard} onClick={handleClick}>
      {/* Image & Badges */}
      <div className={styles.imageWrapper}>
        <img src={info.image} alt={info.type} className={styles.infoImage} />

        <div className={styles.badgeWrapper}>
          <span className={styles.badgeType}>{info.type}</span>
        </div>
      </div>

      {/* Info Detail */}
      <div className={styles.infoDetail}>
        <div className={styles.metaItem}>
          <div className={styles.metaItem}>
            <CalendarDays size={14} className={styles.metaIcon} />
            <span>{info.date}</span>
          </div>
          <span> • </span>
          <div className={styles.metaItem}>
            <Clock4 size={14} className={styles.metaIcon} />
            <span>{info.time}</span>
          </div>
        </div>

        <h3>{info.title}</h3>

        {/* Description */}
        <p className={styles.description}>{info.description}</p>
      </div>
    </Card>
  );
}
