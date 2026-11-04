import { useRef, useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { IoMdCloudUpload } from 'react-icons/io';

import { validateImageFile } from '@/utils/validators';
import styles from './FileDropzone.module.css';

export default function FileDropzone({
  file,
  onFileChange,
  accept = '.jpg,.jpeg,.png,.pdf',
  label,
  required = false,
  hint = 'Supported formats: JPG, PNG, PDF (Max 5MB)',
  disabled = false,
  imageOnly = false,
  maxFileSize = 4 * 1024 * 1024,
}) {
  const inputRef = useRef(null);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const handleSelectedFile = (selectedFile) => {
    if (!selectedFile || disabled) return;

    if (imageOnly) {
      const validationError = validateImageFile(selectedFile, {
        maxFileSize,
      });

      if (validationError) {
        setError(validationError);
        return;
      }
    }

    setError('');
    onFileChange?.(selectedFile);
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];

    handleSelectedFile(selectedFile);

    event.target.value = '';
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    if (disabled) return;

    const droppedFile = event.dataTransfer.files?.[0];

    handleSelectedFile(droppedFile);
  };

  const handleRemoveFile = () => {
    setError('');
    onFileChange?.(null);
  };

  const handleDownload = () => {
    if (!file) return;

    const url = URL.createObjectURL(file);
    const link = document.createElement('a');

    link.href = url;
    link.download = file.name;
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className={styles.container}>
      {label && (
        <label className={styles.label}>
          {label}
          {required && <span className={styles.required}> *</span>}
        </label>
      )}

      <div
        className={`${styles.dropzone} ${isDragging ? styles.dragActive : ''}
                     ${disabled ? styles.disabled : ''} ${error ? styles.errorBorder : ''}`}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        role="button"
        tabIndex={disabled ? -1 : 0}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            if (!disabled) inputRef.current?.click();
          }
        }}
        aria-disabled={disabled}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className={styles.fileInput}
          onChange={handleFileChange}
          disabled={disabled}
        />

        <div className={styles.dropzoneContent}>
          <div className={styles.uploadIconWrapper}>
            <IoMdCloudUpload size={26} />
          </div>

          <h4 className={styles.dropzoneText}>
            Klik untuk upload atau drag and drop
          </h4>

          <span className={styles.hint}>{hint}</span>
        </div>
      </div>

      {error && <p className={styles.errorText}>{error}</p>}

      {file && (
        <div className={styles.fileCard}>
          <div className={styles.fileCardLeft}>
            <div className={styles.extensionBadge}>
              {file.name.split('.').pop().toUpperCase()}
            </div>

            <div className={styles.fileDetails}>
              <span className={styles.fileName}>{file.name}</span>
              <span className={styles.fileSize}>
                {(file.size / 1024).toFixed(2)} KB
              </span>
            </div>
          </div>

          <div className={styles.fileActions}>
            <button
              type="button"
              className={styles.iconBtn}
              title="Download"
              onClick={handleDownload}
            >
              <Download size={16} />
            </button>

            <button
              type="button"
              className={styles.iconBtn}
              title="Hapus"
              onClick={handleRemoveFile}
              disabled={disabled}
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
