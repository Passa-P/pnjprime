import { Loader2, ArrowRight } from 'lucide-react';
import styles from './Button.module.css';

const icons = {
  arrow: ArrowRight,
};

export default function Button({
  children,
  variant = 'white',
  onClick,
  type = 'button',
  className = '',
  icon,
  disabled = false,
  loading = false,
  loadingText = 'Memproses...',
}) {
  const Icon = icons[icon];

  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant]} ${
        loading ? styles.loading : ''
      } ${className}`}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? (
        <>
          <Loader2 size={16} className={styles.spinner} />
          {loadingText}
        </>
      ) : (
        <>
          {children}
          {Icon && <Icon size={16} />}
        </>
      )}
    </button>
  );
}
