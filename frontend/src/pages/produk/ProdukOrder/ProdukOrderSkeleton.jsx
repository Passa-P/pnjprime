import pageStyles from './ProdukOrder.module.css'; // Sesuaikan path CSS halaman ProdukOrder
import styles from './ProdukOrderSkeleton.module.css';

export default function ProdukOrderSkeleton({ isAdmin = false }) {
  return (
    <div className={pageStyles.pageWrapper}>
      <div className={pageStyles.OrderGrid}>
        {/* Kolom Kiri */}
        <div className={pageStyles.leftColumn}>
          {/* 1. Stepper Card Skeleton */}
          {!isAdmin && (
            <div className={styles.stepperCard}>
              <div className={styles.stepperTrack}>
                {[1, 2, 3].map((step, index) => (
                  <div key={step} className={styles.stepItemWrapper}>
                    <div className={styles.stepNode}>
                      <div className={`${styles.shimmer} ${styles.stepCircle}`} />
                      <div className={`${styles.shimmer} ${styles.stepLabel}`} />
                    </div>
                    {index < 2 && <div className={styles.stepLine} />}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. Detail Pesanan Form Card Skeleton */}
          <div className={styles.card}>
            <div className={`${styles.shimmer} ${styles.sectionTitle}`} />

            <div className={styles.formGrid}>
              {/* Nama & No Telepon */}
              <div className={styles.fieldGroup}>
                <div className={`${styles.shimmer} ${styles.fieldLabel}`} />
                <div className={`${styles.shimmer} ${styles.inputBox}`} />
              </div>
              <div className={styles.fieldGroup}>
                <div
                  className={`${styles.shimmer} ${styles.fieldLabel} ${styles.labelWide}`}
                />
                <div className={`${styles.shimmer} ${styles.inputBox}`} />
              </div>

              {/* Email (Full Width) */}
              <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                <div
                  className={`${styles.shimmer} ${styles.fieldLabel} ${styles.labelShort}`}
                />
                <div className={`${styles.shimmer} ${styles.inputBox}`} />
              </div>

              {/* Alamat Lengkap (Textarea Full Width) */}
              <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
                <div className={`${styles.shimmer} ${styles.fieldLabel}`} />
                <div className={`${styles.shimmer} ${styles.textareaBox}`} />
              </div>

              {/* Kode Pos & Catatan */}
              <div className={styles.fieldGroup}>
                <div
                  className={`${styles.shimmer} ${styles.fieldLabel} ${styles.labelShort}`}
                />
                <div className={`${styles.shimmer} ${styles.inputBox}`} />
              </div>
              <div className={styles.fieldGroup}>
                <div
                  className={`${styles.shimmer} ${styles.fieldLabel} ${styles.labelShort}`}
                />
                <div className={`${styles.shimmer} ${styles.inputBox}`} />
              </div>
            </div>
          </div>

          {/* 3. Pilih Metode Pengiriman Card Skeleton */}
          <div className={styles.card}>
            <div
              className={`${styles.shimmer} ${styles.sectionTitle} ${styles.titleWide}`}
            />

            <div className={styles.optionList}>
              {[1, 2, 3].map((item) => (
                <div key={item} className={styles.radioOptionBox}>
                  <div className={`${styles.shimmer} ${styles.radioCircle}`} />
                  <div className={`${styles.shimmer} ${styles.optionText}`} />
                </div>
              ))}
            </div>
          </div>

          {/* 4. Metode Pembayaran Card Skeleton */}
          <div className={styles.card}>
            <div
              className={`${styles.shimmer} ${styles.sectionTitle} ${styles.titleMedium}`}
            />

            <div className={`${styles.shimmer} ${styles.infoBannerBox}`} />

            <div className={styles.paymentOptionBox}>
              <div className={`${styles.shimmer} ${styles.radioCircle}`} />
              <div className={styles.paymentTextGroup}>
                <div className={`${styles.shimmer} ${styles.paymentTitle}`} />
                <div className={`${styles.shimmer} ${styles.paymentSub}`} />
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan (Rincian Pesanan Summary Card) */}
        <div className={pageStyles.rightColumn}>
          <div className={styles.card}>
            <div
              className={`${styles.shimmer} ${styles.summaryHeader}`}
            />

            <div className={styles.divider} />

            {/* Produk Item Row */}
            <div className={styles.productRow}>
              <div className={`${styles.shimmer} ${styles.productThumb}`} />
              <div className={styles.productMeta}>
                <div className={`${styles.shimmer} ${styles.productName}`} />
                <div
                  className={`${styles.shimmer} ${styles.productName} ${styles.shortName}`}
                />
                <div className={`${styles.shimmer} ${styles.productQty}`} />
              </div>
              <div className={`${styles.shimmer} ${styles.productPrice}`} />
            </div>

            {/* Promo Input & Button */}
            <div className={styles.promoRow}>
              <div className={`${styles.shimmer} ${styles.promoInput}`} />
              <div className={`${styles.shimmer} ${styles.promoBtn}`} />
            </div>

            <div className={styles.divider} />

            {/* Breakdown Biaya */}
            <div className={styles.breakdownList}>
              {[1, 2, 3].map((row) => (
                <div key={row} className={styles.breakdownRow}>
                  <div className={`${styles.shimmer} ${styles.costLabel}`} />
                  <div className={`${styles.shimmer} ${styles.costValue}`} />
                </div>
              ))}

              <div className={`${styles.breakdownRow} ${styles.totalRow}`}>
                <div className={`${styles.shimmer} ${styles.totalLabel}`} />
                <div className={`${styles.shimmer} ${styles.totalValue}`} />
              </div>
            </div>

            {/* Tombol Lanjut Pembayaran */}
            <div className={`${styles.shimmer} ${styles.submitBtn}`} />
          </div>
        </div>
      </div>
    </div>
  );
}