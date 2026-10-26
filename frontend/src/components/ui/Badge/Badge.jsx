import styles from './Badge.module.css';

export default function Badge({
  children,
  hint,
  variant = 'default',
  size = 'normal',
  icon: Icon,
  iconColor,
  className,
}) {
  const isLarge = size === 'large';

  return (
    <div className={styles.badgeWrapper}>
      <span
        className={`${styles.badge} ${styles[variant] || styles.default} ${
          styles[size] || ''
        } ${className}`}
      >
        {Icon && (
          <Icon
            size={isLarge ? 16 : 12}
            color={iconColor || ''}
            className={styles.icon}
          />
        )}
        {children}
      </span>

      {hint && <span className={styles.hint}>{hint}</span>}
    </div>
  );
}
