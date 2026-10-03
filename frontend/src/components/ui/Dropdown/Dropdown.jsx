import styles from './Dropdown.module.css';

export default function Dropdown({
  label,
  options = [],
  value,
  onChange,
  placeholder = 'Pilih opsi',
  hint,
  error,
}) {
  return (
    <div className={styles.container}>
      {label && (
        <label className={styles.label}>
          {label}
        </label>
      )}

      <select
        className={`${styles.select} ${
          error ? styles.errorBorder : ''
        }`}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
      >
        <option value="">
          {placeholder}
        </option>

        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

      {error ? (
        <span className={styles.error}>
          {error}
        </span>
      ) : (
        hint && (
          <span className={styles.hint}>
            {hint}
          </span>
        )
      )}
    </div>
  );
}