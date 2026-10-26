import styles from './Switch.module.css';

export default function Switch({
  label,
  checked,
  onChange,
  disabled = false,
  variant = 'default',
  className
}) {
  return (
    <div className={`${styles.container} ${className}`}>
      {label && <label className={styles.label}>{label}</label>}

      <div
        className={`${styles.inputWrapper} ${
          variant === 'edit' ? styles.editVariant : ''
        }`}
      >
        <span className={styles.statusText}>
          {checked ? 'Aktif' : 'Nonaktif'}
        </span>

        <label className={styles.switch}>
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange?.(e.target.checked)}
            disabled={disabled}
          />
          <span className={styles.slider} />
        </label>
      </div>
    </div>
  );
}
