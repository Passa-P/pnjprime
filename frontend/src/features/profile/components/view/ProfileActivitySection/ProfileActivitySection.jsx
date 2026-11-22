import { CheckCircle2, UserCheck } from 'lucide-react';

import Card from '@/components/ui/Card/Card';
import styles from './ProfileActivitySection.module.css';
import ProfileActivitySkeleton from './ProfileActivitySkeleton';

export default function ProfileActivitySection({
  activities = [],
  loading = false,
}) {
  return (
    <Card variant="noBorder" className={styles.sectionCard}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Aktivitas Terbaru</h2>
      </div>

      {loading ? (
        <ProfileActivitySkeleton />
      ) : activities.length === 0 ? (
        <p className={styles.emptyText}>Belum ada aktivitas.</p>
      ) : (
        <div className={styles.activityList}>
          {activities.map((act) => (
            <div key={act.id} className={styles.activityItem}>
              <div
                className={`${styles.actIcon} ${
                  act.type === 'green'
                    ? styles.actIconGreen
                    : styles.actIconBlue
                }`}
              >
                {act.type === 'green' ? (
                  <UserCheck size={16} />
                ) : (
                  <CheckCircle2 size={16} />
                )}
              </div>

              <div className={styles.actContent}>
                <div className={styles.actTitleGroup}>
                  <span className={styles.actTitle}>{act.title}</span>
                  <span className={styles.actTime}>{act.timeAgo}</span>
                </div>
                <p className={styles.actDesc}>{act.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
