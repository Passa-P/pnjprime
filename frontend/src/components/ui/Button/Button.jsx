import styles from './Button.module.css';

export default function Button({
  children,
  variant = 'white',
  onClick,
  type = 'button',
  className = '',
}) {
  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
