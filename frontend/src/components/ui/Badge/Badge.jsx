import styles from './Badge.module.css';

export default function Badge({
  children,
  variant = 'default',
  icon: Icon,
  iconColor,
}) {
  return (
    <span className={`${styles.badge} ${styles[variant] || styles.default}`}>
      {Icon && (
        <Icon
          size={12}
          color={(iconColor && iconColor) || ''}
          className={styles.icon}
        />
      )}
      {children}
    </span>
  );
}
