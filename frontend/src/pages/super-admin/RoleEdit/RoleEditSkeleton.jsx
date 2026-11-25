import pageStyles from './RoleEdit.module.css';
import styles from './RoleEditSkeleton.module.css';

export default function RoleEditSkeleton() {
  return (
    <div className={pageStyles.container}>
      {/* 1. Top Bar Action Buttons (Batal & Simpan Perubahan) */}
      <div className={pageStyles.topBar}>
        <div className={pageStyles.actionGroup}>
          <div className={`${styles.shimmer} ${styles.cancelBtn}`} />
          <div className={`${styles.shimmer} ${styles.saveBtn}`} />
        </div>
      </div>

      {/* 2. Two Column Grid: Informasi Role & Pengaturan Hak Akses Awal */}
      <div className={pageStyles.twoColumnGrid}>
        {/* Kartu Kiri: Informasi Role */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={`${styles.shimmer} ${styles.cardTitle}`} />
            <div className={`${styles.shimmer} ${styles.cardSubtitle}`} />
          </div>

          <div className={styles.formStack}>
            {/* Nama Role */}
            <div className={styles.fieldGroup}>
              <div className={`${styles.shimmer} ${styles.fieldLabel}`} />
              <div className={`${styles.shimmer} ${styles.inputBox}`} />
            </div>

            {/* Kode Role (Auto) */}
            <div className={styles.fieldGroup}>
              <div
                className={`${styles.shimmer} ${styles.fieldLabel} ${styles.labelMedium}`}
              />
              <div className={`${styles.shimmer} ${styles.inputBox}`} />
            </div>

            {/* Deskripsi Role */}
            <div className={styles.fieldGroup}>
              <div className={`${styles.shimmer} ${styles.fieldLabel}`} />
              <div className={`${styles.shimmer} ${styles.textareaBox}`} />
            </div>

            {/* Status Role Switch */}
            <div className={styles.fieldGroup}>
              <div
                className={`${styles.shimmer} ${styles.fieldLabel} ${styles.labelWide}`}
              />
              <div className={`${styles.shimmer} ${styles.statusSwitchBox}`} />
            </div>
          </div>
        </div>

        {/* Kartu Kanan: Pengaturan Hak Akses Awal */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div
              className={`${styles.shimmer} ${styles.cardTitle} ${styles.titleWide}`}
            />
            <div className={`${styles.shimmer} ${styles.cardSubtitle}`} />
          </div>

          <div className={styles.formStack}>
            {/* 2 Radio Cards */}
            <div className={styles.radioList}>
              {[1, 2].map((item) => (
                <div key={item} className={styles.radioCard}>
                  <div className={`${styles.shimmer} ${styles.radioCircle}`} />
                  <div className={styles.radioTextGroup}>
                    <div className={`${styles.shimmer} ${styles.radioTitle}`} />
                    <div className={`${styles.shimmer} ${styles.radioSub}`} />
                  </div>
                </div>
              ))}
            </div>

            {/* Pilih Sumber Role */}
            <div className={styles.fieldGroup}>
              <div className={`${styles.shimmer} ${styles.fieldLabel}`} />
              <div className={`${styles.shimmer} ${styles.inputBox}`} />
              <div className={`${styles.shimmer} ${styles.helperText}`} />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Card: Ringkasan Permission */}
      <div className={styles.card}>
        <div className={styles.summaryHeaderRow}>
          <div className={styles.cardHeader}>
            <div className={`${styles.shimmer} ${styles.cardTitle}`} />
            <div className={`${styles.shimmer} ${styles.cardSubtitle}`} />
          </div>
          <div className={`${styles.shimmer} ${styles.configBtn}`} />
        </div>

        <div className={styles.summaryGrid}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div key={item} className={styles.summaryItemCard}>
              <div className={`${styles.shimmer} ${styles.moduleName}`} />
              <div className={styles.moduleCountRow}>
                <div className={`${styles.shimmer} ${styles.statusDot}`} />
                <div className={`${styles.shimmer} ${styles.moduleCount}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}