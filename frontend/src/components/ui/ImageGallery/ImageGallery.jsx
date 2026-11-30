import { useEffect, useState } from 'react';
import styles from './ImageGallery.module.css';

// Ambil ID video dari link YouTube (watch, youtu.be, shorts, embed)
const getYouTubeId = (url = '') => {
  const match = String(url ?? '')
    .trim()
    .match(
      /^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/
    );
  return match ? match[1] : null;
};

export default function ImageGallery({
  images = [],
  media = [],
  badges = [],
  availabilityStatus = null,
  videoLink = null, // BARU (1): prop link YouTube
}) {
  // BARU (2): ubah link YouTube jadi item galeri
  const youtubeId = getYouTubeId(videoLink);
  const youtubeItem = youtubeId
    ? { type: 'youtube', url: videoLink, youtubeId }
    : null;

  // 👇 Gabungkan gambar & media, lalu bersihkan data yang kosong/rusak
  const allMedia = [...images, ...media, ...(youtubeItem ? [youtubeItem] : [])].filter((item) => {
    if (!item) return false;
    const url = typeof item === 'object' ? item.url : item;
    // Buang jika URL kosong atau tidak valid
    return typeof url === 'string' && url.trim() !== '';
  });

  const [selectedMedia, setSelectedMedia] = useState(allMedia[0]);
  const firstUrl = allMedia.length
    ? (typeof allMedia[0] === 'object' ? allMedia[0].url : allMedia[0])
    : '';

  useEffect(() => {
    setSelectedMedia(allMedia[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firstUrl]);

  // BARU (3): deteksi item YouTube
  const isYouTube = (item) => typeof item === 'object' && item?.type === 'youtube';

  // 👇 Deteksi Video
  const isVideo = (item) => {
    if (!item) return false;
    if (isYouTube(item)) return false; // BARU (3): YouTube bukan file video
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
            {/custom/i.test(availabilityStatus)
              ? 'Pre-Order (Custom)'
              : /pre/i.test(availabilityStatus)
                ? 'Pre-Order'
                : 'Ready'}
          </span>
        )}

        {/* 👇 Render Video atau Gambar Utama */}
        {/* BARU (4): preview YouTube, diputar langsung di halaman */}
        {isYouTube(selectedMedia) ? (
          <iframe
            key={selectedMedia.youtubeId}
            className={styles.mainImage}
            src={`https://www.youtube.com/embed/${selectedMedia.youtubeId}`}
            title="Video YouTube"
            style={{ border: 0, width: '100%', height: '100%', aspectRatio: '16 / 9' }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : isVideo(selectedMedia) ? (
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
            // BARU (5a): item YouTube dibuat ulang tiap render, jadi bandingkan lewat youtubeId
            const isSelected =
              selectedMedia === item ||
              (isYouTube(item) && isYouTube(selectedMedia));

            return (
              <button
                key={index}
                type="button"
                className={`${styles.thumbnailButton} ${
                  isSelected ? styles.activeThumbnail : ''
                }`}
                onClick={() => setSelectedMedia(item)} // 👈 Klik = ganti media utama
              >
                {/* BARU (5b): thumbnail YouTube dengan ikon play */}
                {isYouTube(item) ? (
                  <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <img
                      src={`https://img.youtube.com/vi/${item.youtubeId}/default.jpg`}
                      alt="Thumbnail YouTube"
                      className={styles.thumbnailImage}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: 18,
                        background: 'rgba(0,0,0,0.35)',
                      }}
                    >
                      ▶
                    </span>
                  </div>
                ) : isItemVideo ? (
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