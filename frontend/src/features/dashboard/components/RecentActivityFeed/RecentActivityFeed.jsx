import { useNavigate } from 'react-router-dom';

import { ROUTES } from '@/constants/routes.constants';
import Button from '@/components/ui/Button/Button';
import styles from './RecentActivityFeed.module.css';

export default function RecentActivityFeed({ activities = [] }) {
  const navigate = useNavigate();

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>Aktivitas Terbaru</h3>
      </div>

      <hr className={styles.divider} />

      <div className={styles.feedList}>
        {activities.map((item) => {
          const IconComponent = item.icon;
          return (
            <div key={item.id} className={styles.feedItem}>
              <div
                className={styles.iconBox}
                style={{
                  backgroundColor: item.iconBg,
                  color: item.iconColor,
                }}
              >
                <IconComponent size={18} />
              </div>
              <div className={styles.content}>
                <h4 className={styles.itemTitle}>{item.title}</h4>
                <p className={styles.itemDesc}>{item.description}</p>
                <span className={styles.itemTime}>{item.time}</span>
              </div>
            </div>
          );
        })}
      </div>

      <hr className={styles.divider} />

      <Button
        variant="default"
        className={styles.fullLogBtn}
        onClick={() => navigate(ROUTES.ACTIVITY_LOG)}
      >
        LIHAT LOG LENGKAP
      </Button>
    </div>
  );
}
