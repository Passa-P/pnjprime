import styles from './Dropdown.module.css';

export default function Dropdown({
  label,
  options = [],
  value,
  onChange,
  placeholder,
  hint,
  hintIcon: HintIcon,
  hintColor = 'var(--color-hint)',
  error,
  onBlur,
  required = false,
  variant = 'default',
  disabled = false,
}) {
  return (
    <div className={styles.container}>
      {label && (
        <label className={styles.label}>
          {label}
          {required && <span className={styles.required}> *</span>}
        </label>
      )}

      <div className={styles.selectWrapper}>
        <select
          disabled={disabled}
          className={`${styles.select} ${error ? styles.errorBorder : ''} 
                    ${variant === 'edit' ? styles.editVariant : ''}
                    ${disabled ? styles.disabled : ''}`}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onBlur={onBlur}
        >
          {/* 👇 OPSI PLACEHOLDER: Hanya tampil, tapi tidak bisa dipilih 👇 */}
          {placeholder && (
            <option value="" disabled hidden>
              {placeholder}
            </option>
          )}

          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {error ? (
        <span className={styles.error}>{error}</span>
      ) : (
        hint && (
          <div className={styles.hint} style={{ color: hintColor }}>
            {HintIcon && <HintIcon size={14} />}
            <span>{hint}</span>
          </div>
        )
      )}
    </div>
  );
}