import styles from './Textarea.module.css';

export default function Textarea({
  label,
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  hint,
  rows = 4,
  className = '',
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

      <textarea
        disabled={disabled}
        className={`${styles.textarea} ${error ? styles.errorBorder : ''} 
                  ${variant === 'edit' ? styles.editVariant : ''} 
                  ${disabled ? styles.disabled : ''}
                  ${className}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        rows={rows}
        required={required}
      />

      {error ? (
        <p className={styles.errorText}>{error}</p>
      ) : (
        hint && <p className={styles.hintText}>{hint}</p>
      )}
    </div>
  );
}
