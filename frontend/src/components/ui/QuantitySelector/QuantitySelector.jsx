import styles from './QuantitySelector.module.css';

export default function QuantitySelector({
  value,
  min = 1,
  max,
  onChange,
}) {
  const handleDecrease = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  const handleIncrease = () => {
    if (max && value >= max) return;

    onChange(value + 1);
  };

  return (
    <div className={styles.container}>
      <button
        type="button"
        className={styles.button}
        onClick={handleDecrease}
        disabled={value <= min}
      >
        -
      </button>

      <span className={styles.value}>
        {value}
      </span>

      <button
        type="button"
        className={styles.button}
        onClick={handleIncrease}
        disabled={max && value >= max}
      >
        +
      </button>
    </div>
  );
}