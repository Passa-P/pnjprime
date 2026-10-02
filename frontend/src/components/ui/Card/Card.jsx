import styles from './Card.module.css';

export default function Card({
  children,
  variant = 'default',
  className = '',
  onClick,
}) {
  return (
    <div
      className={`${styles.card} ${styles[variant] || ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
