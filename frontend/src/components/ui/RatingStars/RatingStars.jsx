import { IoStar } from 'react-icons/io5';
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
      {[1, 2, 3, 4, 5].map((star) => {
        const fillPercentage = Math.min(Math.max(value - star + 1, 0), 1) * 100;

        return (
          <button
            key={star}
            type="button"
            className={styles.starButton}
            disabled={readOnly}
            onClick={() => handleClick(star)}
          >
            <span
              className={styles.starWrapper}
              style={{ width: size, height: size }}
            >
              <IoStar size={size} className={styles.starEmpty} />

              <span
                className={styles.starFill}
                style={{ width: `${fillPercentage}%` }}
              >
                <IoStar size={size} className={styles.starFilled} />
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
