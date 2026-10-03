import { useState } from 'react';
import styles from './ImageGallery.module.css';

export default function ImageGallery({
  images = [],
  badges = [],
}) {
  const [selectedImage, setSelectedImage] = useState(
    images[0] || ''
  );

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImageWrapper}>
        {badges.length > 0 && (
          <div className={styles.badges}>
            {badges.map((badge, index) => (
              <span
                key={index}
                className={styles.badge}
              >
                {badge}
              </span>
            ))}
          </div>
        )}

        <img
          src={selectedImage}
          alt="Product"
          className={styles.mainImage}
        />
      </div>

      {images.length > 1 && (
        <div className={styles.thumbnailContainer}>
          {images.map((image, index) => (
            <button
              key={index}
              type="button"
              className={`${styles.thumbnailButton} ${
                selectedImage === image
                  ? styles.activeThumbnail
                  : ''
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