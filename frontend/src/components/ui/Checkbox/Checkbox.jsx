import styles from './Checkbox.module.css';

export default function Checkbox({
  label,
  checked,
  onChange,
  id,
  variant = 'default', // 'default' | 'card'
  children,
  labelClassName = '',
}) {
  return (
    <div
      className={`${styles.container} ${
        variant === 'card' ? styles.cardVariant : ''
      } ${checked && variant === 'card' ? styles.cardChecked : ''}`}
      onClick={(e) => {
        if (
          variant === 'card' &&
          onChange &&
          !e.target.closest('input, label')
        ) {
          onChange({ target: { checked: !checked } });
        }
      }}
    >
      <div className={styles.checkboxWrapper}>
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={onChange}
          className={styles.checkbox}
        />

        {label && (
          <label
            htmlFor={id}
            className={`${variant === 'card' ? styles.labelCard : styles.label} ${labelClassName}`}
          >
            {label}
          </label>
        )}
      </div>

      {/* Variant Card Additional Content */}
      {variant === 'card' && children && (
        <div className={styles.cardContent}>{children}</div>
      )}
    </div>
  );
}
