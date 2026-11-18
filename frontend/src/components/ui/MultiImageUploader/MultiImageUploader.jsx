import { useRef, useState } from 'react';
import { ImagePlus, Plus, X, Play } from 'lucide-react';

import Input from '@/components/ui/Input/Input';
import styles from './MultiImageUploader.module.css';

export default function MultiImageUploader({
  images = [],
  onChange,
  maxImages = 5,
  label = 'Upload Foto & Video',
  variant = 'default',
  videoLink = '',
  onVideoLinkChange,
}) {
  const fileInputRef = useRef(null);
  // Kita hanya menyimpan "URL pratinjau" di state, bukan file asli
  const [selectedPreviewIndex, setSelectedPreviewIndex] = useState(0);
  const [draggedIndex, setDraggedIndex] = useState(null);

  const MAX_IMAGE_SIZE_MB = 5;
  const MAX_VIDEO_SIZE_MB = 20;

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const validMedia = [];

    for (const file of files) {
      const isImage = file.type.startsWith('image/');
      const isVideo = file.type.startsWith('video/');

      if (!isImage && !isVideo) {
        alert(`File "${file.name}" tidak didukung.`);
        continue;
      }
      if (isImage && file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
        alert(
          `Foto "${file.name}" terlalu besar. Maksimal ${MAX_IMAGE_SIZE_MB} MB.`
        );
        continue;
      }
      if (isVideo && file.size > MAX_VIDEO_SIZE_MB * 1024 * 1024) {
        alert(
          `Video "${file.name}" terlalu besar. Maksimal ${MAX_VIDEO_SIZE_MB} MB.`
        );
        continue;
      }

      validMedia.push({
        file: file,
        preview: URL.createObjectURL(file),
        type: isVideo ? 'video' : 'image',
      });
    }

    if (validMedia.length > 0) {
      const updatedImages = [...images, ...validMedia].slice(0, maxImages);
      onChange?.(updatedImages);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveImage = (indexToRemove) => {
    // Bersihkan URL memori saat gambar dihapus
    if (images[indexToRemove]?.preview) {
      URL.revokeObjectURL(images[indexToRemove].preview);
    }
    const updatedImages = images.filter((_, index) => index !== indexToRemove);
    onChange?.(updatedImages);
    if (selectedPreviewIndex >= updatedImages.length) {
      setSelectedPreviewIndex(Math.max(0, updatedImages.length - 1));
    }
  };

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetIndex) => {
    e.preventDefault();

    if (draggedIndex === null || draggedIndex === targetIndex) return;

    const updatedImages = [...images];

    // Tukar posisi kedua media
    [updatedImages[draggedIndex], updatedImages[targetIndex]] = [
      updatedImages[targetIndex],
      updatedImages[draggedIndex],
    ];

    onChange?.(updatedImages);
    setSelectedPreviewIndex(targetIndex);
    setDraggedIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleMainZoneClick = () => {
    fileInputRef.current?.click();
  };

  const currentMainMedia = images[selectedPreviewIndex] || images[0];

  const isMainMediaVideo =
    typeof currentMainMedia === 'string'
      ? currentMainMedia.match(/\.(mp4|webm|ogg)$/i)
      : currentMainMedia?.type === 'video';

  const mainMediaUrl =
    typeof currentMainMedia === 'string'
      ? currentMainMedia
      : currentMainMedia?.preview;

  const isView = variant === 'view';

  return (
    <div className={styles.uploaderContainer}>
      {!isView && (
        <div className={styles.headerRow}>
          <span className={styles.title}>{label}</span>
          <span className={styles.subtitle}>
            Maks {maxImages} Media (Foto Maks {MAX_IMAGE_SIZE_MB}MB, Video Maks{' '}
            {MAX_VIDEO_SIZE_MB}MB)
          </span>
        </div>
      )}

      {!isView && (
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelect}
          accept="image/png, image/jpeg, image/jpg, image/webp, video/mp4, video/webm"
          multiple
          className={styles.hiddenInput}
        />
      )}

      {currentMainMedia ? (
        <div
          className={`${styles.mainPreviewBox} ${variant === 'edit' ? styles.editVariant : ''}`}
          onClick={variant === 'view' ? undefined : handleMainZoneClick}
        >
          {isMainMediaVideo ? (
            <video
              src={mainMediaUrl}
              controls
              className={styles.mainPreviewImg}
              style={{ objectFit: 'contain', backgroundColor: 'black' }}
            />
          ) : (
            <img
              src={mainMediaUrl}
              alt="Main Preview"
              className={styles.mainPreviewImg}
            />
          )}
        </div>
      ) : (
        variant !== 'view' && (
          <div
            className={`${styles.mainDropzone} ${variant === 'edit' ? styles.editVariant : ''}`}
            onClick={handleMainZoneClick}
          >
            <div className={styles.iconWrapper}>
              <ImagePlus size={32} color="var(--color-blue)" />
            </div>
            <p className={styles.dropzoneText}>Seret & Lepas Foto / Video</p>
            <span className={styles.dropzoneSubtext}>
              atau klik untuk meramban berkas
            </span>
            <span className={styles.aspectBadge}>Rekomendasi rasio 1:1</span>
          </div>
        )
      )}

      <div className={styles.slotsGrid}>
        {(variant === 'view' ? images : Array.from({ length: maxImages })).map(
          (_, index) => {
            const mediaItem = images[index];
            const isThumbVideo =
              typeof mediaItem === 'string'
                ? mediaItem.match(/\.(mp4|webm|ogg)$/i)
                : mediaItem?.type === 'video';
            const thumbUrl =
              typeof mediaItem === 'string' ? mediaItem : mediaItem?.preview;
            const isFirstSlot = index === 0;
            const isSelected = index === selectedPreviewIndex;

            if (mediaItem) {
              return (
                <div
                  key={index}
                  className={`${styles.thumbnailCard} ${
                    variant === 'view'
                      ? styles.viewThumbnail
                      : styles.draggableThumbnail
                  } ${isSelected ? (variant === 'edit' ? styles.selectedSlotEdit : styles.selectedSlotDefault) : ''}`}
                  draggable={variant !== 'view'}
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, index)}
                  onDragEnd={handleDragEnd}
                  onClick={() => setSelectedPreviewIndex(index)}
                >
                  {isThumbVideo ? (
                    <>
                      <video
                        src={thumbUrl}
                        className={styles.thumbnailImg}
                        style={{ objectFit: 'cover' }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          backgroundColor: 'rgba(0,0,0,0.3)',
                        }}
                      >
                        <Play color="white" size={16} fill="white" />
                      </div>
                    </>
                  ) : (
                    <img
                      src={thumbUrl}
                      alt={`Upload ${index + 1}`}
                      className={styles.thumbnailImg}
                    />
                  )}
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
                className={`${styles.emptySlot} ${variant === 'edit' ? styles.editVariant : ''}`}
                onClick={handleMainZoneClick}
              >
                <Plus size={16} />
                <span>Slot {index + 1}</span>
              </button>
            );
          }
        )}
      </div>

      {variant !== 'view' && (
        <Input
          label="Link Video"
          name="videoLink"
          placeholder="https://youtube.com"
          value={videoLink}
          onChange={(e) => onVideoLinkChange?.(e.target.value)}
          customInputWrapper={styles.videoLinkInput}
        />
      )}
    </div>
  );
}
