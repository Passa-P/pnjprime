import { Star } from 'lucide-react';
import styles from './RatingStars.module.css';

export default function RatingStars({
  value = 0,
  onChange,
  size = 16,
  readOnly = true,
}) {
  const handleClick = (rating) => {
    if (!readOnly && onChange) {
      onChange(rating);
    }
  };

  return (
    <div className={styles.container}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={styles.starButton}
          disabled={readOnly}
          onClick={() => handleClick(star)}
        >
          <Star
            size={size}
            className={`${styles.star} ${
              star <= value ? styles.filled : ''
            }`}
            fill={
              star <= value
                ? 'var(--color-secondary)'
                : 'transparent'
            }
          />
        </button>
      ))}
    </div>
  );
}