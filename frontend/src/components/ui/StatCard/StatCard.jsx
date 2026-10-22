import { useFitText } from '@/hooks/useFitText';
import styles from './StatCard.module.css';

export default function StatCard({
  title,
  count,
  subtext,
  icon: Icon,
  variant = 'default', // 'primary' | 'default'
  iconVariant, // 'blue' | 'orange' | 'green' | 'red' | 'cyan' | 'purple'
  subtextLeftIcon: SubtextLeftIcon,
  subtextRightIcon: SubtextRightIcon,
  subtextIconColor,
}) {
  const isPrimary = variant === 'primary';

  const { ref: countRef } = useFitText({ min: 18, max: 36, deps: count });

  return (
    <div
      className={`${styles.card} ${isPrimary ? styles.primaryCard : styles.defaultCard}`}
    >
      <div className={styles.info}>
        <div className={styles.topSection}>
          <div className={styles.headerGroup}>
            <span className={styles.title}>{title}</span>
            <h2 ref={countRef} className={styles.count}>
              {count}
            </h2>
          </div>

          {Icon && (
            <div
              className={`${styles.iconBox} ${
                isPrimary && !iconVariant
                  ? styles.primaryIconBox
                  : styles[iconVariant]
              }`}
            >
              <Icon size={24} />
            </div>
          )}
        </div>

        <div className={styles.bottomSection}>
          <hr className={styles.divider} />
          <div className={styles.subtextWrapper}>
            {SubtextLeftIcon && (
              <SubtextLeftIcon
                size={14}
                color={subtextIconColor || 'currentColor'}
                className={styles.subtextIcon}
              />
            )}
            <span className={styles.subtext}>{subtext}</span>
            {SubtextRightIcon && (
              <SubtextRightIcon
                size={14}
                color={subtextIconColor || 'currentColor'}
                className={styles.subtextIcon}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
