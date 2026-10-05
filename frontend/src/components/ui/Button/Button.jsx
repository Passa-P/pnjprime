import { ArrowRight } from 'lucide-react';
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
}) {
  const Icon = icons[icon];

  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
      {Icon && <Icon size={16} />}
    </button>
  );
}