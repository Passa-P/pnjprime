import styles from './Textarea.module.css';

export default function Textarea({
  label,
  placeholder,
  value,
  onChange,
  error,
  hint,
  rows = 4,
}) {
  return (
    <div className={styles.container}>
      {label && (
        <label className={styles.label}>
          {label}
        </label>
      )}

      <textarea
        className={`${styles.textarea} ${
          error ? styles.errorBorder : ''
        }`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
      />

      {error ? (
        <p className={styles.errorText}>{error}</p>
      ) : (
        hint && <p className={styles.hintText}>{hint}</p>
      )}
    </div>
  );
}