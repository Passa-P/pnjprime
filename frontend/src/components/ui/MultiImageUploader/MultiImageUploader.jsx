import { useRef, useState } from 'react';
import { ImagePlus, Plus, X } from 'lucide-react';
import styles from './MultiImageUploader.module.css';

export default function MultiImageUploader({
  images = [],
  onChange,
  maxImages = 5,
  label = 'Upload Foto Produk & Video',
  variant = 'default',
}) {
  const fileInputRef = useRef(null);
  const [selectedPreviewIndex, setSelectedPreviewIndex] = useState(0);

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
    if (selectedPreviewIndex >= updatedImages.length) {
      setSelectedPreviewIndex(Math.max(0, updatedImages.length - 1));
    }
  };

  const handleMainZoneClick = () => {
    fileInputRef.current?.click();
  };

  const currentMainImage = images[selectedPreviewIndex] || images[0];

  const isView = variant === 'view';

  return (
    <div className={styles.uploaderContainer}>
      {!isView && (
        <div className={styles.headerRow}>
          <span className={styles.title}>{label}</span>
          <span className={styles.subtitle}>
            Maks {maxImages} Foto (PNG/JPG)
          </span>
        </div>
      )}

      {!isView && (
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelect}
          accept="image/png, image/jpeg, image/jpg"
          multiple
          className={styles.hiddenInput}
        />
      )}

      {/* Main Dropzone / Preview Display */}
      {currentMainImage ? (
        <div
          className={`${styles.mainPreviewBox} ${
            variant === 'edit' ? styles.editVariant : ''
          }`}
          onClick={variant === 'view' ? undefined : handleMainZoneClick}
        >
          <img
            src={currentMainImage}
            alt="Main Preview"
            className={styles.mainPreviewImg}
          />
        </div>
      ) : (
        variant !== 'view' && (
          <div
            className={`${styles.mainDropzone} ${
              variant === 'edit' ? styles.editVariant : ''
            }`}
            onClick={handleMainZoneClick}
          >
            <div className={styles.iconWrapper}>
              <ImagePlus size={32} color="var(--color-blue)" />
            </div>
            <p className={styles.dropzoneText}>Seret & Lepas Foto / Video</p>
            <span className={styles.dropzoneSubtext}>
              atau klik untuk meramban berkas direktori
            </span>
            <span className={styles.aspectBadge}>Rekomendasi rasio 1:1</span>
          </div>
        )
      )}

      {/* Grid Thumbnail Slots */}
      <div className={styles.slotsGrid}>
        {(variant === 'view' ? images : Array.from({ length: maxImages })).map(
          (_, index) => {
            const imgUrl = images[index];
            const isFirstSlot = index === 0;
            const isSelected = index === selectedPreviewIndex;

            if (imgUrl) {
              return (
                <div
                  key={index}
                  className={`${styles.thumbnailCard} ${
                    isSelected
                      ? variant === 'edit'
                        ? styles.selectedSlotEdit
                        : styles.selectedSlotDefault
                      : ''
                  }`}
                  onClick={() => setSelectedPreviewIndex(index)}
                >
                  <img
                    src={imgUrl}
                    alt={`Upload ${index + 1}`}
                    className={styles.thumbnailImg}
                  />

                  {isFirstSlot && (
                    <span className={styles.mainBadge}>Utama</span>
                  )}

                  {variant !== 'view' && (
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
                  )}
                </div>
              );
            }

            return (
              <button
                key={index}
                type="button"
                className={`${styles.emptySlot} ${
                  variant === 'edit' ? styles.editVariant : ''
                }`}
                onClick={handleMainZoneClick}
              >
                <Plus size={16} />
                <span>Slot {index + 1}</span>
              </button>
            );
          }
        )}
      </div>
    </div>
  );
}
