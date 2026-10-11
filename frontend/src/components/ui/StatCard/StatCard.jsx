import styles from './StatCard.module.css';

export default function StatCard({
  title,
  count,
  subtext,
  icon: Icon,
  countVariant = '',
}) {
  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <div>
          <span className={styles.title}>{title}</span>
          <h2 className={`${styles.count} ${styles[countVariant]}`}>{count}</h2>
        </div>
        <div>
          <hr className={styles.divider} />
          <span className={styles.subtext}>{subtext}</span>
        </div>
      </div>
      {Icon && (
        <div className={styles.iconWrapper}>
          <svg width="0" height="0">
            <defs>
              <linearGradient
                id="iconGradient"
                x1="00%"
                y1="0%"
                x2="80%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgba(255, 255, 255, 1)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
              </linearGradient>
            </defs>
          </svg>

          <Icon className={styles.icon} size={140} color="url(#iconGradient)" />
        </div>
      )}
    </div>
  );
}
