import { useState, useEffect } from 'react';
import { useFitText } from '@/hooks/useFitText';
import useCountUp from '@/hooks/useCountUp';
import useInView from '@/hooks/useInView';
import styles from './StatCard.module.css';

const parseCount = (value) => {
  if (typeof value === 'number') return value;

  return Number(String(value).replace(/[^\d]/g, '')) || 0;
};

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
  animationDelay = 0,
}) {
  const isPrimary = variant === 'primary';

  const { ref, isInView } = useInView();
  const [shouldCount, setShouldCount] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShouldCount(true);
    }, animationDelay * 1000);

    return () => clearTimeout(timer);
  }, [animationDelay]);

  const numericCount = parseCount(count);
  const animatedCount = useCountUp(shouldCount ? numericCount : 0, 1500);

  const { ref: countRef } = useFitText({
    min: 18,
    max: 36,
    deps: count,
  });

  return (
    <div
      ref={ref}
      className={`${styles.card} ${
        isPrimary ? styles.primaryCard : styles.defaultCard
      }`}
    >
      <div className={styles.info}>
        <div className={styles.topSection}>
          <div className={styles.headerGroup}>
            <span className={styles.title}>{title}</span>
            <h2 ref={countRef} className={styles.count}>
              {typeof count === 'string' && count.startsWith('Rp')
                ? `Rp ${animatedCount.toLocaleString('id-ID')}`
                : animatedCount.toLocaleString('id-ID')}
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
