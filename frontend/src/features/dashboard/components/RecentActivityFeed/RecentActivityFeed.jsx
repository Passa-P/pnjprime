import { useNavigate } from 'react-router-dom';
import { UserPlus, Package, CreditCard, CheckCircle, Clock, Activity } from 'lucide-react';
import { FaShieldAlt } from 'react-icons/fa';

import { ROUTES } from '@/constants/routes.constants';
import Button from '@/components/ui/Button/Button';
import styles from './RecentActivityFeed.module.css';

const ICON_MAP = {
  UserPlus,
  Package,
  CreditCard,
  CheckCircle,
  Clock,
  Activity,
  FaShieldAlt,
};

export default function RecentActivityFeed({ activities = [] }) {
  const navigate = useNavigate();

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>Aktivitas Terbaru</h3>
      </div>

      <hr className={styles.divider} />

      <div className={styles.feedList}>
        {activities.length > 0 ? (
          activities.map((item) => {
            const IconComponent =
              typeof item.icon === 'string'
                ? ICON_MAP[item.icon] || Activity
                : item.icon || Activity;

            return (
              <div key={item.id} className={styles.feedItem}>
                <div
                  className={styles.iconBox}
                  style={{
                    backgroundColor: item.iconBg || '#EFF6FF',
                    color: item.iconColor || '#2563EB',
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
          })
        ) : (
          <div style={{ textAlign: 'center', padding: '24px', color: '#6b7280' }}>
            Belum ada aktivitas tercatat.
          </div>
        )}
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
