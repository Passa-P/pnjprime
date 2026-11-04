import { useState } from 'react';
import {
  Building2,
  FileText,
  PlusCircle,
  SquarePen,
  Wallet,
  Plus,
  Info,
  ChevronLeft,
  ChevronRight,
  Megaphone,
  XCircle,
  CheckCircle2,
  Clock,
  ClockFading,
  Copy,
  Landmark,
} from 'lucide-react';
import { FaCircleCheck, FaCircleXmark } from 'react-icons/fa6';

import FileDropzone from '@/components/ui/FileDropzone/FileDropzone';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Checkbox from '@/components/ui/Checkbox/Checkbox';

import styles from './BookingStep4Review.module.css';

export default function BookingStep4Review({
  ruangan = {
    name: 'Nama Ruangan',
    subName: 'PUT LT.3',
  },
  formData = {},
  savedDocuments = {},
  paymentProof,
  onUploadProof,
  bookingStatus = 'review', // 'review' | 'pending' | 'approved' | 'cancelled'
  isDirektur = false,
  onGoToStep,
  onPrev,
  onSubmit,
}) {
  const [agreed, setAgreed] = useState(false);

  const isSubmitted = bookingStatus !== 'review';

  const hasKtp = formData.useSavedData
    ? savedDocuments.hasKtpFile
    : Boolean(formData.ktpFile);

  const hasNpwp = formData.useSavedData
    ? formData.bookingType === 'company'
      ? (savedDocuments.hasCompanyNpwpFile ?? savedDocuments.hasNpwpFile)
      : savedDocuments.hasNpwpFile
    : Boolean(
        formData.bookingType === 'company'
          ? formData.companyNpwpFile
          : formData.npwpFile
      );

  const bookingDate = formData.bookingDate
    ? new Date(formData.bookingDate)
    : new Date('2026-09-23');

  const formattedDate = bookingDate.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const formattedDateShort = bookingDate.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const checkIn = formData.checkInTime || '09:00';
  const checkOut = formData.checkOutTime || '16:00';
  const session = formData.session || 'full_day';

  const [copiedText, setCopiedText] = useState('');

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(''), 2000);
  };

  return (
    <div className={styles.stepContainer}>
      {['pending', 'review'].includes(bookingStatus) && (
        <Card variant="noBorder" className={styles.formCard}>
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
                <strong className={styles.dataTitle}>{ruangan.name}</strong>
                <span className={styles.dataSub}>{ruangan.subName}</span>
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
                  {formData.bookingType === 'company'
                    ? 'Perusahaan'
                    : 'Individu'}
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

              {formData.bookingType !== 'company' && (
                <>
                  <div className={styles.dataCol}>
                    <span className={styles.dataLabel}>Nomor KTP</span>
                    <strong className={styles.dataTitle}>
                      {formData.useSavedData
                        ? savedDocuments.ktpNumber || '-'
                        : formData.ktpNumber || '-'}
                    </strong>
                  </div>

                  <div className={styles.dataCol}>
                    <span className={styles.dataLabel}>File KTP</span>
                    <span
                      className={
                        hasKtp
                          ? styles.statusAvailable
                          : styles.statusUnavailable
                      }
                    >
                      {hasKtp ? 'Tersedia' : 'Belum tersedia'}
                    </span>
                  </div>
                </>
              )}

              <div className={styles.dataCol}>
                <span className={styles.dataLabel}>Nomor NPWP</span>
                <strong className={styles.dataTitle}>
                  {formData.useSavedData
                    ? formData.bookingType === 'company'
                      ? savedDocuments.companyNpwpNumber ||
                        savedDocuments.npwpNumber ||
                        '-'
                      : savedDocuments.npwpNumber || '-'
                    : formData.bookingType === 'company'
                      ? formData.companyNpwpNumber || '-'
                      : formData.npwpNumber || '-'}
                </strong>
              </div>

              <div className={styles.dataCol}>
                <span className={styles.dataLabel}>File NPWP</span>
                <span
                  className={
                    hasNpwp ? styles.statusAvailable : styles.statusUnavailable
                  }
                >
                  {hasNpwp ? 'Tersedia' : 'Belum tersedia'}
                </span>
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
          {/* <div className={styles.reviewCard}>
            <div className={styles.reviewCardHeaderBetween}>
              <div className={styles.headerTitleGroup}>
                <div className={styles.iconBox}>
                  <Wallet size={16} className={styles.headerIcon} />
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
          </div> */}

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
      )}

      {/* 7. Hero Card Sukses setelah Submit */}
      {bookingStatus !== 'review' && (
        <>
          <Card variant="softGradient" className={styles.heroCard}>
            <div
              className={
                bookingStatus === 'cancelled'
                  ? styles.cancelledIconWrapper
                  : styles.successIconWrapper
              }
            >
              {bookingStatus === 'cancelled' ? (
                <FaCircleXmark size={32} />
              ) : (
                <FaCircleCheck size={32} />
              )}
            </div>

            {bookingStatus !== 'cancelled' && (
              <div className={styles.badgeSuccess}>
                BOOKINGAN BERHASIL DIKIRIM
              </div>
            )}

            <h2 className={styles.heroTitle}>
              {bookingStatus === 'cancelled'
                ? 'Pesanan di Batalkan'
                : 'Pesanan Berhasil Dibuat!'}
            </h2>

            <p className={styles.heroSubtitle}>
              {bookingStatus === 'cancelled'
                ? 'Pesanan Tidak tersedia / Kadaluarsa, Pesanan Telah di Batalkan.'
                : 'Pesanan anda berhasil tercatat dalam sistem dan kini sedang menunggu persetujuan serta konfirmasi dari admin untuk memastikan ketersedian ruangan.'}
            </p>

            {bookingStatus == 'cancelled' && (
              <div className={styles.badgeCancelled}>
                <XCircle size={14} /> Pesanan di Batalkan Admin
              </div>
            )}

            <div className={styles.gridSummaryContainer}>
              <div className={styles.summaryGridBox}>
                <div className={styles.summaryItem}>
                  <span className={styles.summaryLabel}>NOMOR BOOKINGAN</span>
                  {bookingStatus === 'approved' ? (
                    <div className={styles.copyRow}>
                      <strong className={styles.summaryValueTitle}>
                        {formData.bookingNumber}
                      </strong>
                      <button
                        type="button"
                        className={styles.copyBtnInline}
                        onClick={() => handleCopy('BKG-2026-0081')}
                      >
                        <Copy size={14} />{' '}
                        {copiedText === 'BKG-2026-0081' ? 'Tersalin' : 'Salin'}
                      </button>
                    </div>
                  ) : (
                    <span className={styles.summaryValueTitle}>
                      Akan muncul setelah pembayaran!
                    </span>
                  )}
                </div>

                <div className={styles.summaryItem}>
                  <span className={styles.summaryLabel}>STATUS PEMESANAN</span>
                  {bookingStatus === 'cancelled' ? (
                    <div className={styles.statusApprovalBadge}>
                      <XCircle size={14} /> Di Batalkan Admin
                    </div>
                  ) : bookingStatus === 'approved' ? (
                    <div className={styles.statusApprovalBadge}>
                      <CheckCircle2 size={14} /> Telah Disetujui Oleh Admin
                    </div>
                  ) : (
                    <div className={styles.statusApprovalBadge}>
                      <ClockFading size={16} /> Menunggu Konfirmasi
                    </div>
                  )}
                </div>

                <div className={styles.summaryItem}>
                  <span className={styles.summaryLabel}>RUANGAN TERPILIH</span>
                  <strong className={styles.summaryValueTitle}>
                    {ruangan.name}
                  </strong>
                  <span className={styles.summaryValueSub}>
                    {ruangan.subName}
                  </span>
                </div>

                <div className={styles.summaryItem}>
                  <span className={styles.summaryLabel}>
                    JADWAL & TOTAL BIAYA
                  </span>
                  <strong className={styles.summaryValueTitle}>
                    {formattedDateShort}, {checkIn} - {checkOut} WIB
                  </strong>
                  <span className={styles.summaryPriceText}>
                    Total: Rp {formData.totalPrice.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          {isDirektur && (
            <div className={styles.navigationRow}>
              <Button
                variant="outlineYellowDarkText"
                className={styles.backBtn}
                onClick={onPrev}
              >
                <ChevronLeft size={16} />
                Kembali
              </Button>

              <Button variant="yellowDarkText" disabled={!paymentProof}>
                Menunggu Persetujuan Admin RTPU
                <ChevronRight size={16} />
              </Button>
            </div>
          )}
        </>
      )}

      {/* 8. Card Pembayaran Virtual Account */}
      {bookingStatus === 'approved' && (
        <Card variant="noBorder" className={styles.paymentCard}>
          <div className={styles.submittedInfoCard}>
            <div className={styles.submittedInfoIconBox}>
              <Megaphone size={18} />
            </div>

            <div className={styles.submittedInfoText}>
              <h4>Informasi</h4>
              <p>
                Bookingan berhasil disetujui oleh admin, segera lakukan
                pembayaran melalui Nomor Rekening di bawah ini.
              </p>
            </div>
          </div>

          <div className={styles.vaHeader}>
            <div className={styles.bankMeta}>
              <div className={styles.bankIconWrapper}>
                <Landmark size={24} />
              </div>

              <div>
                <h3 className={styles.bankTitle}>Nomor Rekening Mandiri</h3>
                <p className={styles.bankSubtitle}>
                  Konfirmasi Pesanan Dalam 24 jam
                </p>
              </div>
            </div>

            <div className={styles.statusBadge}>
              <Clock size={12} color="var(--color-amber)" />
              <span>Menunggu Pembayaran</span>
            </div>
          </div>

          {/* Box Total Tagihan & Timer */}
          <div className={styles.billGrid}>
            <div className={styles.billCard}>
              <div className={styles.billMetaLabel}>Total Tagihan</div>
              <div className={styles.billAmount}>
                Rp {formData.totalPrice?.toLocaleString('id-ID')}
              </div>
            </div>
            <div className={styles.statusCard}>
              <div className={styles.billMetaLabel}>Batas Waktu Pembayaran</div>
              <div className={styles.timerCount}>23:59:00</div>
            </div>
          </div>

          {/* Box Nomor VA */}
          <div className={styles.vaNumberSection}>
            <label className={styles.sectionLabel}>Nomor Rekening</label>

            <div className={styles.vaInputWrapper}>
              <span className={styles.vaNumberText}>8800 1223 7766 9890</span>

              <Button
                variant="yellowDarkText"
                className={styles.copyBtn}
                onClick={() => handleCopy('8800 1223 7766 9890')}
              >
                <Copy size={14} />
                {copiedText === '8800 1223 7766 9890' ? 'Tersalin' : 'Salin'}
              </Button>
            </div>
          </div>

          {/* Instruksi Singkat */}
          <div className={styles.instructionBox}>
            <span className={styles.sectionTitle}>Instruksi Singkat</span>

            <p className={styles.instructionText}>
              Transfer melalui ATM, m-Banking, E-Wallet menggunakan Nomor
              Rekening di atas. Simpan bukti transaksi Anda.
            </p>
          </div>

          {/* Upload Bukti Pembayaran */}
          <div className={styles.uploadSection}>
            <FileDropzone
              label="Upload Bukti Pembayaran"
              file={paymentProof}
              onFileChange={onUploadProof}
              accept=".jpg,.jpeg,.png"
              hint="Format JPG, PNG (Maksimal 5 MB)"
              imageOnly
              maxFileSize={5 * 1024 * 1024}
            />
          </div>

          {/* Mini Summary Box */}
          <div className={styles.miniSummaryGrid}>
            <div className={styles.paymentSummaryItem}>
              <span className={styles.paymentSummaryLabel}>No Bookingan</span>
              <span className={styles.paymentSummaryValue}>
                {formData.bookingNumber}
              </span>
            </div>

            <div className={styles.paymentSummaryItem}>
              <span className={styles.paymentSummaryLabel}>
                Metode Pembayaran
              </span>
              <span className={styles.paymentSummaryValue}>Transfer Bank</span>
            </div>

            <div className={styles.paymentSummaryItem}>
              <span className={styles.paymentSummaryLabel}>
                Tanggal Pesanan
              </span>
              <span className={styles.paymentSummaryValue}>
                {formData.orderDate
                  ? new Date(formData.orderDate).toLocaleDateString('id-ID')
                  : '-'}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className={styles.navigationRow}>
            <Button
              variant="outlineYellowDarkText"
              className={styles.backBtn}
              onClick={onPrev}
            >
              <ChevronLeft size={16} />
              Kembali
            </Button>
            <Button variant="yellowDarkText" disabled={!paymentProof}>
              Konfirmasi Bookingan <ChevronRight size={16} />
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
