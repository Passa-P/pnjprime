import { useState } from 'react';
import styles from './ImageGallery.module.css';

export default function ImageGallery({
  images = [],
  media = [],
  badges = [],
  availabilityStatus = null,
}) {
  // 👇 Gabungkan gambar & media, lalu bersihkan data yang kosong/rusak
  const allMedia = [...images, ...media].filter((item) => {
    if (!item) return false;
    const url = typeof item === 'object' ? item.url : item;
    // Buang jika URL kosong atau tidak valid
    return typeof url === 'string' && url.trim() !== '';
  });

  const [selectedMedia, setSelectedMedia] = useState(allMedia[0]);

  // 👇 Deteksi Video
  const isVideo = (item) => {
    if (!item) return false;
    if (typeof item === 'object' && item.type === 'video') return true;
    const url = typeof item === 'object' ? item.url : item;
    const videoExtensions = ['.mp4', '.webm', '.ogg', '.mov'];
    return videoExtensions.some((ext) => String(url).toLowerCase().includes(ext));
  };

  // 👇 Ambil URL dari String atau Object
  const getMediaUrl = (item) => {
    if (!item) return '';
    return typeof item === 'object' ? item.url : item;
  };

  if (!allMedia.length) return null;

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImageWrapper}>
        {/* Badges */}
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

        {/* Status */}
        {availabilityStatus && (
          <span className={styles.badgeAvailability}>
            {availabilityStatus === 'ready'
              ? 'Ready'
              : availabilityStatus === 'custom'
                ? 'Pre-Order (Custom)'
                : 'Pre-Order'}
          </span>
        )}

        {/* 👇 Render Video atau Gambar Utama */}
        {isVideo(selectedMedia) ? (
          <video 
            src={getMediaUrl(selectedMedia)} 
            controls 
            className={styles.mainImage} 
          />
        ) : (
          <img 
            src={getMediaUrl(selectedMedia)} 
            alt="Media Utama" 
            className={styles.mainImage} 
            // 👇 Tambahkan ini agar kalau gambar error (404), dia sembunyiin atau kasih fallback
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/600x400?text=Gambar+Tidak+Tersedia';
            }}
          />
        )}
      </div>

      {/* 👇 Thumbnail */}
      {allMedia.length > 1 && (
        <div className={styles.thumbnailContainer}>
          {allMedia.map((item, index) => {
            const url = getMediaUrl(item);
            const isItemVideo = isVideo(item);
            const isSelected = selectedMedia === item;

            return (
              <button
                key={index}
                type="button"
                className={`${styles.thumbnailButton} ${
                  isSelected ? styles.activeThumbnail : ''
                }`}
                onClick={() => setSelectedMedia(item)} // 👈 Klik = ganti media utama
              >
                {isItemVideo ? (
                  <div style={{ width: '100%', height: '100%', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '12px', borderRadius: '4px' }}>
                    ▶ Video
                  </div>
                ) : (
                  <img
                    src={url}
                    alt={`Thumbnail ${index + 1}`}
                    className={styles.thumbnailImage}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}