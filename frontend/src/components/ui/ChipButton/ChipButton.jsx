import styles from './ChipButton.module.css';

export default function ChipButton({
  label,
  isActive = false,
  onClick,
  className,
}) {
  return (
    <button
      type="button"
      className={`${styles.chipButton} ${isActive ? styles.active : ''} ${className}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
