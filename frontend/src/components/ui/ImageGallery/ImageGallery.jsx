import { useState } from 'react';
import styles from './ImageGallery.module.css';

export default function ImageGallery({
  images = [],
  badges = [],
  availabilityStatus = null,
}) {
  const [selectedImage, setSelectedImage] = useState(images[0] || '');

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImageWrapper}>
        {badges.length > 0 && (
          <div className={styles.badges}>
            {badges.map((badge, index) => (
              <span
                key={index}
                className={index === 1 ? styles.badgeSecondary : styles.badge}
              >
                {badge}
              </span>
            ))}
          </div>
        )}

        {availabilityStatus && (
          <span className={styles.badgeAvailability}>
            {availabilityStatus === 'ready' ? 'Ready' : 'Pre-Order'}
          </span>
        )}

        <img src={selectedImage} alt="Produk" className={styles.mainImage} />
      </div>

      {images.length > 1 && (
        <div className={styles.thumbnailContainer}>
          {images.map((image, index) => (
            <button
              key={index}
              type="button"
              className={`${styles.thumbnailButton} ${
                selectedImage === image ? styles.activeThumbnail : ''
              }`}
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className={styles.thumbnailImage}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
