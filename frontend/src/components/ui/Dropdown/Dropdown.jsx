import styles from './Dropdown.module.css';

export default function Dropdown({
  label,
  options = [],
  value,
  onChange,
  placeholder,
  hint,
  error,
  required = false,
  variant = 'default',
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
          className={`${styles.select} ${error ? styles.errorBorder : ''} 
          ${variant === 'edit' ? styles.editVariant : ''}`}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
        >
          {placeholder && <option value="">{placeholder}</option>}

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
        hint && <span className={styles.hint}>{hint}</span>
      )}
    </div>
  );
}
