import styles from './ChipButton.module.css';

export default function ChipButton({
  label,
  isActive = false,
  onClick,
}) {
  return (
    <button
      type="button"
      className={`${styles.chipButton} ${
        isActive ? styles.active : ''
      }`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}