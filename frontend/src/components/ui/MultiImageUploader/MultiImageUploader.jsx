import { useRef } from 'react';
import { ImagePlus, Plus, X } from 'lucide-react';
import styles from './MultiImageUploader.module.css';

export default function MultiImageUploader({
  images = [],
  onChange,
  maxImages = 5,
  label = 'Upload Foto Produk & Video',
}) {
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const newImageUrls = files.map((file) => URL.createObjectURL(file));
    const updatedImages = [...images, ...newImageUrls].slice(0, maxImages);
    onChange?.(updatedImages);
  };

  const handleRemoveImage = (indexToRemove) => {
    const updatedImages = images.filter((_, index) => index !== indexToRemove);
    onChange?.(updatedImages);
  };

  const handleMainZoneClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={styles.uploaderContainer}>
      <div className={styles.headerRow}>
        <span className={styles.title}>{label}</span>
        <span className={styles.subtitle}>Maks {maxImages} Foto (PNG/JPG)</span>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/png, image/jpeg, image/jpg"
        multiple
        className={styles.hiddenInput}
      />

      {/* Main Dropzone */}
      <div className={styles.mainDropzone} onClick={handleMainZoneClick}>
        <div className={styles.iconWrapper}>
          <ImagePlus size={32} color="var(--color-blue)" />
        </div>
        <p className={styles.dropzoneText}>Seret & Lepas Foto / Video</p>
        <span className={styles.dropzoneSubtext}>
          atau klik untuk meramban berkas direktori
        </span>
        <span className={styles.aspectBadge}>Rekomendasi rasio 1:1</span>
      </div>

      {/* Grid Thumbnail Slots */}
      <div className={styles.slotsGrid}>
        {Array.from({ length: maxImages }).map((_, index) => {
          const imgUrl = images[index];
          const isFirstSlot = index === 0;

          if (imgUrl) {
            return (
              <div key={index} className={styles.thumbnailCard}>
                <img
                  src={imgUrl}
                  alt={`Upload ${index + 1}`}
                  className={styles.thumbnailImg}
                />
                {isFirstSlot && <span className={styles.mainBadge}>Utama</span>}
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveImage(index);
                  }}
                >
                  <X size={12} />
                </button>
              </div>
            );
          }

          return (
            <button
              key={index}
              type="button"
              className={styles.emptySlot}
              onClick={handleMainZoneClick}
            >
              <Plus size={16} />
              <span>Slot {index + 1}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
