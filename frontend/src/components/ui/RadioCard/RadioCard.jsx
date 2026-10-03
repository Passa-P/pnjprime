import styles from './RadioCard.module.css';

export default function RadioCard({
  name,
  options = [],
  selectedValue,
  onChange,
}) {
  return (
    <div className={styles.wrapper}>
      {options.map((option) => {
        const selected =
          selectedValue === option.value;

        return (
          <label
            key={option.value}
            className={`${styles.card} ${
              selected ? styles.selected : ''
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selected}
              onChange={() =>
                onChange?.(option.value)
              }
            />

            <div className={styles.content}>
              <div>
                <div className={styles.titleRow}>
                  <span className={styles.radio}>
                    <span
                      className={styles.radioDot}
                    />
                  </span>

                  <span className={styles.title}>
                    {option.title}
                  </span>
                </div>

                {option.subtitle && (
                  <p className={styles.subtitle}>
                    {option.subtitle}
                  </p>
                )}
              </div>

              {option.price && (
                <span className={styles.price}>
                  {option.price}
                </span>
              )}
            </div>
          </label>
        );
      })}
    </div>
  );
}