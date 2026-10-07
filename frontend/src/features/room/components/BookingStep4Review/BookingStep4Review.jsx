import { useState } from 'react';
import {
  Building2,
  FileText,
  PlusCircle,
  SquarePen,
  Plus,
  Info,
  ChevronLeft,
  ChevronRight,
  Megaphone,
  CheckCircle2,
  ClockFading,
} from 'lucide-react';
import { FaCircleCheck } from 'react-icons/fa6';

import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Checkbox from '@/components/ui/Checkbox/Checkbox';

import styles from './BookingStep4Review.module.css';

export default function BookingStep4Review({
  room = {
    name: 'Nama Ruangan',
    subName: 'PUT LT.3',
  },
  formData = {},
  isSubmitted = false,
  onGoToStep,
  onPrev,
  onSubmit,
}) {
  const [agreed, setAgreed] = useState(false);

  const formattedDate = formData.bookingDate
    ? formData.bookingDate
    : 'Rabu, 23 September 2026';

  const checkIn = formData.checkInTime || '09:00';
  const checkOut = formData.checkOutTime || '16:00';
  const session = formData.session || 'full_day';

  return (
    <div className={styles.stepContainer}>
      <Card variant="default" className={styles.formCard}>
        <div className={styles.formHeader}>
          <h2>Review & Konfirmasi</h2>
          <p>Periksa kembali detail booking Anda sebelum submit</p>
        </div>

        <div className={styles.successAlert}>Add-on berhasil disimpan.</div>

        {/* 1. Card Detail Ruangan & Waktu */}
        <div className={styles.reviewCard}>
          <div className={styles.reviewCardHeader}>
            <div className={styles.iconBox}>
              <Building2 size={16} className={styles.headerIcon} />
            </div>
            <h3>Detail Ruangan & Waktu</h3>
          </div>

          <div className={styles.dataGrid}>
            <div className={styles.dataCol}>
              <span className={styles.dataLabel}>Ruangan</span>
              <strong className={styles.dataTitle}>{room.name}</strong>
              <span className={styles.dataSub}>{room.subName}</span>
            </div>

            <div className={styles.dataCol}>
              <span className={styles.dataLabel}>Tanggal & Waktu</span>
              <strong className={styles.dataTitle}>{formattedDate}</strong>
              <span className={styles.dataSub}>
                {checkIn} – {checkOut} · Paket Sesi: {session}
              </span>
            </div>

            <div className={styles.dataCol}>
              <span className={styles.dataLabel}>Tujuan</span>
              <span className={styles.dataTitle}>
                {formData.purpose || '-'}
              </span>
            </div>

            <div className={styles.dataCol}>
              <span className={styles.dataLabel}>Jumlah Peserta</span>
              <strong className={styles.dataTitle}>
                {formData.participants || '10'} orang
              </strong>
            </div>

            <div className={styles.dataColFull}>
              <span className={styles.dataLabel}>Permintaan Tambahan</span>
              <span className={styles.dataValue}>
                {formData.additionalRequests || '-'}
              </span>
            </div>
          </div>

          {!isSubmitted && (
            <button
              type="button"
              className={styles.editButton}
              onClick={() => onGoToStep?.(1)}
            >
              <SquarePen size={15} /> Edit Detail
            </button>
          )}
        </div>

        {/* 2. Card Dokumen & Tipe Pemesanan */}
        <div className={styles.reviewCard}>
          <div className={styles.reviewCardHeader}>
            <div className={styles.iconBox}>
              <FileText size={16} className={styles.headerIcon} />
            </div>
            <h3>Dokumen & Tipe Pemesanan</h3>
          </div>

          <div className={styles.dataGrid}>
            <div className={styles.dataCol}>
              <span className={styles.dataLabel}>Tipe Pemesanan</span>
              <span className={styles.badgeIndividu}>
                {formData.bookingType === 'company' ? 'Perusahaan' : 'Individu'}
              </span>
            </div>

            <div className={styles.dataCol}>
              <span className={styles.dataLabel}>Sumber Dokumen</span>
              <strong className={styles.dataTitle}>
                {formData.useSavedData !== false
                  ? 'Dari Profil'
                  : 'Dokumen Baru'}
              </strong>
            </div>

            <div className={styles.dataCol}>
              <span className={styles.dataLabel}>Nomor KTP</span>
              <strong className={styles.dataTitle}>5555555</strong>
            </div>

            <div className={styles.dataCol}>
              <span className={styles.dataLabel}>File KTP</span>
              <span className={styles.statusAvailable}>Tersedia</span>
            </div>

            <div className={styles.dataCol}>
              <span className={styles.dataLabel}>Nomor NPWP</span>
              <strong className={styles.dataTitle}>5555555</strong>
            </div>

            <div className={styles.dataCol}>
              <span className={styles.dataLabel}>File NPWP</span>
              <span className={styles.statusAvailable}>Tersedia</span>
            </div>
          </div>

          {!isSubmitted && (
            <button
              type="button"
              className={styles.editButton}
              onClick={() => onGoToStep?.(2)}
            >
              <SquarePen size={15} /> Edit Dokumen
            </button>
          )}
        </div>

        {/* 3. Card Add-ons Terpilih */}
        <div className={styles.reviewCard}>
          <div className={styles.reviewCardHeader}>
            <div className={styles.iconBox}>
              <PlusCircle size={16} className={styles.headerIcon} />
            </div>
            <h3>Add-ons Terpilih ({formData.selectedAddons?.length || 0})</h3>
          </div>

          {formData.selectedAddons && formData.selectedAddons.length > 0 ? (
            <div className={styles.addonsList}>
              {formData.selectedAddons.map((addon) => (
                <div key={addon.id} className={styles.addonItemCard}>
                  <div>
                    <h4 className={styles.addonItemTitle}>{addon.name}</h4>
                    <span className={styles.addonItemSub}>
                      Quantity: {addon.quantity} × Rp
                      {addon.unitPrice?.toLocaleString('id-ID')}
                    </span>
                  </div>

                  <span className={styles.addonItemPrice}>
                    Rp{addon.totalPrice?.toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className={styles.emptyAddonText}>Tidak ada add-on dipilih.</p>
          )}

          {!isSubmitted && (
            <button
              type="button"
              className={styles.editButton}
              onClick={() => onGoToStep?.(3)}
            >
              <SquarePen size={15} /> Edit Add-ons
            </button>
          )}
        </div>

        {/* 4. Card Data Penagihan Opsional */}
        <div className={styles.reviewCard}>
          <div className={styles.reviewCardHeaderBetween}>
            <div className={styles.headerTitleGroup}>
              <div className={styles.iconBox}>
                <FileText size={16} className={styles.headerIcon} />
              </div>
              <h3>Data Penagihan</h3>
            </div>
            <span className={styles.badgeOpsional}>Opsional</span>
          </div>

          <p>
            Isi jika pihak yang ditagih berbeda dari data akun Anda. Kosongkan
            untuk menggunakan data akun.
          </p>

          {!isSubmitted && (
            <Button variant="outline" className={styles.billingBtn}>
              <Plus size={16} /> Gunakan Data Penagihan Berbeda
            </Button>
          )}
        </div>

        {/* 5. Syarat & Ketentuan */}
        <div className={styles.termsCard}>
          <Checkbox
            id="terms-checkbox"
            label="Saya menyetujui syarat dan ketentuan"
            checked={agreed || isSubmitted}
            onChange={(e) => setAgreed(e.target.checked)}
            disabled={isSubmitted}
          />

          <ul className={styles.termsList}>
            <li>
              Booking ini bersifat permintaan dan menunggu persetujuan admin
            </li>
            <li>Total harga final akan dikonfirmasi oleh admin</li>
            <li>Pembayaran dilakukan setelah booking disetujui</li>
            <li>Pembatalan booking mengikuti kebijakan yang berlaku</li>
            <li>
              Saya bertanggung jawab atas kerusakan yang terjadi selama
              penggunaan
            </li>
          </ul>
        </div>

        {/* 6. Info Banner / Status Card setelah submit */}
        {!isSubmitted ? (
          <div className={styles.infoBanner}>
            <div className={styles.infoBannerHeader}>
              <Info size={18} className={styles.infoIcon} />
              <span>Setelah Submit:</span>
            </div>
            <ol className={styles.numberedInfoList}>
              <li>
                Booking Anda akan masuk status <strong>Pending</strong>
              </li>
              <li>Admin akan mereview dan mengkonfirmasi ketersediaan</li>
              <li>Anda akan menerima notifikasi approval/rejection</li>
              <li>Jika approved, Anda dapat melanjutkan ke pembayaran</li>
            </ol>
          </div>
        ) : (
          <div className={styles.submittedInfoCard}>
            <div className={styles.submittedInfoIconBox}>
              <Megaphone size={18} />
            </div>
            <div className={styles.submittedInfoText}>
              <h4>Informasi</h4>
              <p>Bookingan berhasil mohon tunggu persetujuan admin</p>
            </div>
          </div>
        )}

        {/* Bottom Navigation Bar */}
        <div className={styles.navigationRow}>
          <Button variant="outline" onClick={onPrev} disabled={isSubmitted}>
            <ChevronLeft size={18} /> Kembali
          </Button>

          {!isSubmitted ? (
            <Button
              variant="yellowDarkText"
              className={styles.nextBtn}
              onClick={onSubmit}
              disabled={!agreed}
            >
              Simpan Booking <ChevronRight size={18} />
            </Button>
          ) : (
            <div className={styles.badgeSaved}>
              <span>Tersimpan</span>
              <CheckCircle2 size={15} />
            </div>
          )}
        </div>
      </Card>

      {/* 7. Hero Card Sukses setelah Submit */}
      {isSubmitted && (
        <Card variant="softGradient" className={styles.heroCard}>
          <div className={styles.successIconWrapper}>
            <FaCircleCheck size={32} />
          </div>

          <div className={styles.badgeSuccess}>BOOKINGAN BERHASIL DIKIRIM</div>

          <h2 className={styles.heroTitle}>Pesanan Berhasil Dibuat!</h2>

          <p className={styles.heroSubtitle}>
            Pesanan anda berhasil tercatat dalam sistem dan kini sedang menunggu
            persetujuan serta konfirmasi dari admin untuk memastikan ketersedian
            ruangan.
          </p>

          <div className={styles.gridSummaryContainer}>
            <div className={styles.summaryGridBox}>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>NOMOR BOOKINGAN</span>
                <span className={styles.summaryValueTitle}>
                  Akan muncul setelah pembayaran!
                </span>
              </div>

              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>STATUS PEMESANAN</span>
                <div className={styles.statusPendingBadge}>
                  <ClockFading size={16} /> Menunggu Konfirmasi
                </div>
              </div>

              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>RUANGAN TERPILIH</span>
                <strong className={styles.summaryValueTitle}>
                  {room.name}
                </strong>
                <span className={styles.summaryValueSub}>{room.subName}</span>
              </div>

              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>
                  JADWAL & TOTAL BIAYA
                </span>
                <strong className={styles.summaryValueTitle}>
                  {formattedDate}, {checkIn} - {checkOut} WIB
                </strong>
                <span className={styles.summaryPriceText}>
                  Total: Rp xxx.xxx
                </span>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
