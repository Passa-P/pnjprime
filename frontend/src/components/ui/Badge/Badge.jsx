import styles from './Badge.module.css';

export default function Badge({
  children,
  variant = 'default',
  size = 'normal',
  icon: Icon,
  iconColor,
}) {
  const isLarge = size === 'large';

  return (
    <span
      className={`${styles.badge} ${styles[variant] || styles.default} ${
        styles[size] || ''
      }`}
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
  );
}
