import styles from './RadioCard.module.css';

export default function RadioCard({
  name,
  columns = 1,
  options = [],
  selectedValue,
  hint,
  error,
  variant = 'default',
  onChange,
}) {
  return (
    <div
      className={styles.wrapper}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {options.map((option) => {
        const selected = selectedValue === option.value;

        return (
          <label
            key={option.value}
            className={`${styles.card} ${
              selected
                ? variant === 'secondary'
                  ? styles.selectedSecondary
                  : styles.selected
                : ''
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selected}
              onChange={() => onChange?.(option.value)}
            />

            <div className={styles.content}>
              <div className={styles.leftColumn}>
                <span className={styles.radio}>
                  <span className={styles.radioDot} />
                </span>
                <div>
                  <span className={styles.title}>{option.title}</span>
                  {option.subtitle && (
                    <p className={styles.subtitle}>{option.subtitle}</p>
                  )}
                </div>
              </div>

              {option.price && (
                <span className={styles.price}>{option.price}</span>
              )}
            </div>
          </label>
        );
      })}

      {error ? (
        <p className={styles.errorText}>{error}</p>
      ) : (
        hint && <p className={styles.hintText}>{hint}</p>
      )}
    </div>
  );
}
