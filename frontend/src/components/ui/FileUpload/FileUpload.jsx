import styles from './FileUpload.module.css';

export default function FileUpload({
  label,
  accept,
  file,
  onChange,
  error,
  hint,
  required = false,
}) {
  const handleChange = (e) => {
    const selectedFile = e.target.files?.[0];

    if (selectedFile) {
      onChange(selectedFile);
    }
  };

  return (
    <div className={styles.container}>
      {label && (
        <label className={styles.label}>
          {label}
          {required && <span className={styles.required}> *</span>}
        </label>
      )}

      <div className={`${styles.fileRow} ${error ? styles.errorBorder : ''}`}>
        <label className={styles.chooseButton}>
          Pilih File
          <input
            type="file"
            accept={accept}
            onChange={handleChange}
            className={styles.hiddenInput}
          />
        </label>

        {file ? (
          <span className={styles.fileName}>{file.name}</span>
        ) : (
          <span className={styles.noFileChoosen}>
            Tidak ada file yang dipilih
          </span>
        )}
      </div>

      {error ? (
        <p className={styles.errorText}>{error}</p>
      ) : (
        hint && <p className={styles.hintText}>{hint}</p>
      )}
    </div>
  );
}
