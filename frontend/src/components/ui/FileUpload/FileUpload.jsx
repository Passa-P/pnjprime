import styles from './FileUpload.module.css';

export default function FileUpload({
  label,
  accept,
  file,
  onChange,
  error,
  hint,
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
        </label>
      )}

      <div
        className={`${styles.fileRow} ${
          error ? styles.errorBorder : ''
        }`}
      >
        <label className={styles.chooseButton}>
          Pilih File

          <input
            type="file"
            accept={accept}
            onChange={handleChange}
            className={styles.hiddenInput}
          />
        </label>

        <span className={styles.fileName}>
          {file ? file.name : 'Tidak ada file yang dipilih'}
        </span>
      </div>

      {error ? (
        <p className={styles.errorText}>
          {error}
        </p>
      ) : (
        hint && (
          <p className={styles.hintText}>
            {hint}
          </p>
        )
      )}
    </div>
  );
}