import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2, FileText, PlusCircle, SquarePen, Info, ChevronLeft, ChevronRight,
  Megaphone, XCircle, CheckCircle2, Clock, ClockFading, Copy, Landmark, Download, Send
} from 'lucide-react';
import { FaCircleCheck, FaCircleXmark } from 'react-icons/fa6';

import { ROUTES } from '@/constants/routes.constants';
import ActionModal from '@/components/ui/ActionModal/ActionModal';
import FileDropzone from '@/components/ui/FileDropzone/FileDropzone';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Checkbox from '@/components/ui/Checkbox/Checkbox';
import { getDurasiLabel } from '@/constants/durasiSewa'; 

import apiClient from '@/lib/apiClient';
import FileCard from '@/components/ui/FileCard/FileCard';
import FilePreviewModal from '@/components/ui/FilePreviewModal/FilePreviewModal';
import Textarea from '@/components/ui/Textarea/Textarea';


import styles from './BookingStep4Review.module.css';
import { getManualPaymentMethodsApi } from '@/features/catalog/services/paymentService';
// Path bukti dari DB berbentuk /storage/..., jadi perlu origin backend (tanpa "/api")
const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/api\/?$/, '');
const toFileUrl = (path) =>
  !path ? null : /^https?:/.test(path) ? path : `${API_ORIGIN}${path}`;

const getFileInfo = (path) => {
  const name = (path || '').split('/').pop() || 'bukti-pembayaran';
  const ext = (name.split('.').pop() || '').toUpperCase();
  return { name, ext, isImage: /^(PNG|JPG|JPEG|GIF|WEBP)$/.test(ext) };
};

export default function BookingStep4Review({
  ruangan = {},
  formData = {},
  savedDocuments = {},
  paymentProof,
  onUploadProof,
  onSubmitPayment,
  onPaymentSuccess,
  onVerifyPayment,
  // onFinish,
  isSubmittingPayment = false,
  paymentError = '',
  bookingStatus = 'review',
  isDirektur = false,
  isAdmin = false, // 👈 FLAG ADMIN DARI PARENT
  isSubmitting = false,
  onGoToStep,
  onPrev,
  onSubmit,
  onReject, // 👈 FUNGSI REJECT DARI PARENT
  orderId,
}) {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);
  const [copiedText, setCopiedText] = useState('');
  const [actionModal, setActionModal] = useState(null);
  const [isConfirming, setIsConfirming] = useState(false);

    const [dokumen, setDokumen] = useState(null);
    const [preview, setPreview] = useState(null); // { jenis, nama }

  useEffect(() => {
    if (!orderId) return;
    apiClient
      .get(`/pengajuan-layanan/${orderId}/dokumen`)
      .then((res) => setDokumen(res.data?.data || null))
      .catch(() => setDokumen(null));
  }, [orderId]);

  const unduhDokumen = async (jenis, nama) => {
    try {
      const res = await apiClient.get(`/pengajuan-layanan/${orderId}/dokumen/${jenis}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(res.data);
      const a = document.createElement('a');
      a.href = url;
      a.download = nama || jenis;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch {
      alert('Gagal mengunduh dokumen.');
    }
  };

  const isSubmitted = bookingStatus !== 'review';

  const totalPrice = formData.totalPrice ?? 0;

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


  const jenisNpwp = formData.bookingType === 'company' ? 'npwp_perusahaan' : 'npwp';
  const dokKtp = orderId && dokumen ? dokumen.ktp : null;
  const dokNpwp = orderId && dokumen ? dokumen[jenisNpwp] : null;
  const ktpAda = dokKtp ? dokKtp.tersedia : hasKtp;
  const npwpAda = dokNpwp ? dokNpwp.tersedia : hasNpwp;
  const rupiah = (n) => `Rp ${Number(n || 0).toLocaleString('id-ID')}`;

  const bookingDate = formData.bookingDate
    ? new Date(`${formData.bookingDate}T00:00:00`)
    : null;

  const formattedDate = bookingDate
    ? bookingDate.toLocaleDateString('id-ID', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
      })
    : '-';

  const formattedDateShort = bookingDate
    ? bookingDate.toLocaleDateString('id-ID', {
        day: 'numeric', month: 'long', year: 'numeric',
      })
    : '-';

  const checkIn = formData.checkInTime || formData.startTime || '-';
  const checkOut = formData.checkOutTime || formData.endTime || '-';
  const session = formData.session || 'full_day';

  const [isRejectingPayment, setIsRejectingPayment] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const [manualMethods, setManualMethods] = useState([]);

  useEffect(() => {
    if (bookingStatus !== 'approved' || isAdmin) return;
    let alive = true;
    getManualPaymentMethodsApi()
      .then((data) => { if (alive) setManualMethods(data || []); })
      .catch((err) => console.error(err));
    return () => { alive = false; };
  }, [bookingStatus, isAdmin]);

  const picked = manualMethods[0];
  const bankName = picked?.nama_metode || 'Transfer Manual';
  const accountNumber = picked?.nomor_rekening || 'Belum Tersedia';
  const deadlineMs = formData.waktuKadaluarsa
    ? new Date(formData.waktuKadaluarsa).getTime()
    : null;

  const calcTimeLeft = () =>
    deadlineMs ? Math.max(0, Math.floor((deadlineMs - Date.now()) / 1000)) : 0;

  const [timeLeft, setTimeLeft] = useState(calcTimeLeft);

  useEffect(() => {
    setTimeLeft(calcTimeLeft());
    if (!deadlineMs) return;
    const id = setInterval(() => setTimeLeft(calcTimeLeft()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deadlineMs]);

  const formatTime = (s) =>
    [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60]
      .map((n) => String(n).padStart(2, '0'))
      .join(':');

  const isPaid = formData.paymentStatus === 'Lunas';

  const handleOpenSubmitModal = () => {
    setActionModal({
      type: 'confirmation',
      variant: 'success',
      title: 'Simpan Booking?',
      message:
        'Pastikan seluruh informasi dan dokumen booking ruangan sudah benar sebelum melanjutkan.',
      confirmText: 'Simpan Booking',
    });
  };

  const handleConfirmSubmit = async () => {
    if (isConfirming || isSubmitting) return;

    setIsConfirming(true);

    try {
      const success = await onSubmit?.();

      if (success) {
        setActionModal({
          type: 'feedback',
          variant: 'success',
          icon: Send,
          title: 'Booking Berhasil Disimpan!',
          message:
            'Pengajuan booking ruangan berhasil disimpan dan menunggu proses selanjutnya.',
          actionType: 'booking-success',
        });
      } else {
        setActionModal(null);
      }
    } finally {
      setIsConfirming(false);
    }
  };

  const handleOpenAdminModal = (status) => {
    const isApproved = status === 'Disetujui';

    setActionModal({
      type: 'confirmation',
      variant: isApproved ? 'success' : 'danger',
      icon: isApproved ? CheckCircle2 : XCircle,
      title: isApproved ? 'Setujui Pesanan?' : 'Tolak Pesanan?',
      message: isApproved
        ? 'Apakah Anda yakin ingin menyetujui pengajuan booking ruangan ini?'
        : 'Apakah Anda yakin ingin menolak pengajuan booking ruangan ini?',
      confirmText: isApproved ? 'Setujui' : 'Tolak',
      status,
      action: isApproved ? onSubmit : onReject,
    });
  };

  const handleConfirmAdminAction = async () => {
    if (!actionModal?.action) return;

    const success = await actionModal.action();

    if (success) {
      const isApproved = actionModal.status === 'Disetujui';

      setActionModal({
        type: 'feedback',
        variant: isApproved ? 'success' : 'danger',
        icon: isApproved ? CheckCircle2 : XCircle,
        title: isApproved
          ? 'Pesanan Berhasil Disetujui!'
          : 'Pesanan Berhasil Ditolak!',
        message: isApproved
          ? 'Pengajuan booking ruangan berhasil disetujui.'
          : 'Pengajuan booking ruangan berhasil ditolak.',
      });
    } else {
      setActionModal(null);
    }
  };

  const handleOpenPaymentModal = () => {
    setActionModal({
      type: 'confirmation',
      variant: 'success',
      icon: CheckCircle2,
      title: 'Konfirmasi Pembayaran?',
      message:
        'Pastikan bukti pembayaran yang kamu unggah sudah benar sebelum mengirimkannya.',
      confirmText: 'Kirim Bukti',
      actionType: 'payment',
    });
  };

  const handleConfirmPayment = async () => {
    if (isSubmittingPayment || isConfirming) return;

    const success = await onSubmitPayment?.();

    if (success) {
      setActionModal({
        type: 'feedback',
        variant: 'success',
        icon: Send,
        title: 'Bukti Pembayaran Berhasil Dikirim!',
        message:
          'Bukti pembayaran booking ruangan berhasil dikirim dan menunggu verifikasi admin.',
        actionType: 'payment-success',
      });
    } else {
      setActionModal(null);
    }
  };

  const handleOpenVerifyPaymentModal = (status = 'Lunas') => {
    const isApproved = status === 'Lunas';

    setActionModal({
      type: 'confirmation',
      variant: isApproved ? 'success' : 'danger',
      icon: isApproved ? CheckCircle2 : XCircle,
      title: isApproved ? 'Verifikasi Pembayaran?' : 'Tolak Pembayaran?',
      message: isApproved
        ? 'Apakah kamu yakin ingin memverifikasi pembayaran ini sebagai lunas?'
        : 'Customer akan diminta mengunggah ulang bukti pembayaran.',
      confirmText: isApproved ? 'Verifikasi Lunas' : 'Tolak Pembayaran',
      actionType: 'verify-payment',
      status,
      reason: isApproved ? null : rejectReason.trim(),
    });
  };

  const handleConfirmVerifyPayment = async () => {
    if (isConfirming || isSubmitting) return;

    setIsConfirming(true);

    try {
      const success = await onVerifyPayment?.(actionModal.status, actionModal.reason);

      if (success) {
        const isApproved = actionModal.status === 'Lunas';

        setIsRejectingPayment(false);
        setRejectReason('');

        setActionModal({
          type: 'feedback',
          variant: isApproved ? 'success' : 'danger',
          icon: isApproved ? CheckCircle2 : XCircle,
          title: isApproved ? 'Pembayaran Berhasil Diverifikasi!' : 'Pembayaran Berhasil Ditolak!',
          message: isApproved
            ? 'Pembayaran telah berhasil diverifikasi dan ditandai sebagai lunas.'
            : 'Bukti pembayaran ditolak. Customer dapat mengunggah ulang.',
          actionType: 'verify-payment-success',
        });
      } else {
        setActionModal(null);
      }
    } finally {
      setIsConfirming(false);
    }
  };

  const handleActionModalConfirm = async () => {
    if (actionModal?.actionType === 'verify-payment') {
      await handleConfirmVerifyPayment();
      return;
    }

    if (actionModal?.actionType === 'payment') {
      await handleConfirmPayment();
      return;
    }

    if (isAdmin) {
      await handleConfirmAdminAction();
      return;
    }

    await handleConfirmSubmit();
  };

  return (
    <>
      <div className={styles.stepContainer}>
        <FilePreviewModal
          open={Boolean(preview)}
          nama={preview?.nama}
          fetchFile={() =>
            apiClient
              .get(`/pengajuan-layanan/${orderId}/dokumen/${preview.jenis}`, { responseType: 'blob' })
              .then((res) => res.data)
          }
          onDownload={() => unduhDokumen(preview.jenis, preview.nama)}
          onClose={() => setPreview(null)}
        />

        {['pending', 'review'].includes(bookingStatus) && (
          <Card variant="noBorder" className={styles.formCard}>
            <div className={styles.formHeader}>
              <h2>{isAdmin ? 'Verifikasi Pengajuan Ruangan' : 'Review & Konfirmasi'}</h2>
              <p>{isAdmin ? 'Periksa detail pengajuan sebelum menyetujui' : 'Periksa kembali detail booking Anda sebelum submit'}</p>
            </div>

            {!isAdmin && <div className={styles.successAlert}>Add-on berhasil disimpan.</div>}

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
                    {checkIn} – {checkOut} · Paket: {getDurasiLabel(session)}
                  </span>
                </div>

                {(formData.estimasiDatang || formData.estimasiSelesai) && (
                  <div className={styles.dataCol}>
                    <span className={styles.dataLabel}>Estimasi Datang - Selesai</span>
                    <strong className={styles.dataTitle}>
                      {formData.estimasiDatang || '-'} – {formData.estimasiSelesai || '-'}
                    </strong>
                  </div>
                )}

                <div className={styles.dataCol}>
                  <span className={styles.dataLabel}>Tujuan</span>
                  <span className={styles.dataTitle}>{formData.purpose || '-'}</span>
                </div>

                <div className={styles.dataCol}>
                  <span className={styles.dataLabel}>Jumlah Peserta</span>
                  <strong className={styles.dataTitle}>
                    {formData.participants || '10'} orang
                  </strong>
                </div>

                <div className={styles.dataColFull}>
                  <span className={styles.dataLabel}>Permintaan Tambahan</span>
                  <span className={styles.dataValue}>{formData.additionalRequests || '-'}</span>
                </div>
              </div>

              {!isSubmitted && !isAdmin && (
                <button type="button" className={styles.editButton} onClick={() => onGoToStep?.(1)}>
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
                    {formData.useSavedData !== false ? 'Dari Profil' : 'Dokumen Baru'}
                  </strong>
                </div>

                {formData.bookingType !== 'company' && (
                  <>
                    <div className={styles.dataCol}>
                      <span className={styles.dataLabel}>Nomor KTP</span>
                      <strong className={styles.dataTitle}>
                        {formData.useSavedData ? savedDocuments.ktpNumber || '-' : formData.ktpNumber || '-'}
                      </strong>
                    </div>

                    <div className={styles.dataCol}>
                      <span className={styles.dataLabel}>File KTP</span>
                      {dokKtp?.tersedia ? (
                        <FileCard nama={dokKtp.nama} onView={() => setPreview({ jenis: 'ktp', nama: dokKtp.nama })} onDownload={() => unduhDokumen('ktp', dokKtp.nama)} />
                      ) : (
                        <span className={ktpAda ? styles.statusAvailable : styles.statusUnavailable}>
                          {ktpAda ? 'Tersedia' : 'Belum tersedia'}
                        </span>
                      )}
                    </div>
                  </>
                )}

                <div className={styles.dataCol}>
                  <span className={styles.dataLabel}>Nomor NPWP</span>
                  <strong className={styles.dataTitle}>
                    {formData.useSavedData
                      ? formData.bookingType === 'company'
                        ? savedDocuments.companyNpwpNumber || savedDocuments.npwpNumber || '-'
                        : savedDocuments.npwpNumber || '-'
                      : formData.bookingType === 'company'
                        ? formData.companyNpwpNumber || '-'
                        : formData.npwpNumber || '-'}
                  </strong>
                </div>

                <div className={styles.dataCol}>
                  <span className={styles.dataLabel}>File NPWP</span>
                  {dokNpwp?.tersedia ? (
                    <FileCard nama={dokNpwp.nama} onView={() => setPreview({ jenis: jenisNpwp, nama: dokNpwp.nama })} onDownload={() => unduhDokumen(jenisNpwp, dokNpwp.nama)} />
                  ) : (
                    <span className={npwpAda ? styles.statusAvailable : styles.statusUnavailable}>
                      {npwpAda ? 'Tersedia' : 'Belum tersedia'}
                    </span>
                  )}
                </div>
              </div>

              {!isSubmitted && !isAdmin && (
                <button type="button" className={styles.editButton} onClick={() => onGoToStep?.(2)}>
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
                          Quantity: {addon.quantity} × Rp{addon.unitPrice?.toLocaleString('id-ID')}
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

              {!isSubmitted && !isAdmin && (
                <button type="button" className={styles.editButton} onClick={() => onGoToStep?.(3)}>
                  <SquarePen size={15} /> Edit Add-ons
                </button>
              )}
            </div>

            {/* 4. Syarat & Ketentuan (Cuma muncul buat customer) */}
            {!isAdmin && (
              <div className={styles.termsCard}>
                <Checkbox
                  id="terms-checkbox"
                  label="Saya menyetujui syarat dan ketentuan"
                  checked={agreed || isSubmitted}
                  onChange={(e) => setAgreed(e.target.checked)}
                  disabled={isSubmitted}
                />

                <ul className={styles.termsList}>
                  <li>Booking ini bersifat permintaan dan menunggu persetujuan admin</li>
                  <li>Total harga final akan dikonfirmasi oleh admin</li>
                  <li>Pembayaran dilakukan setelah booking disetujui</li>
                  <li>Pembatalan booking mengikuti kebijakan yang berlaku</li>
                  <li>Saya bertanggung jawab atas kerusakan yang terjadi selama penggunaan</li>
                </ul>
              </div>
            )}

            {/* 5. Info Banner (Cuma muncul buat customer) */}
            {!isAdmin && (
              <div className={styles.infoBanner}>
                <div className={styles.infoBannerHeader}>
                  <Info size={18} className={styles.infoIcon} />
                  <span>Setelah Submit:</span>
                </div>
                <ol className={styles.numberedInfoList}>
                  <li>Booking Anda akan masuk status <strong>Pending</strong></li>
                  <li>Admin akan mereview dan mengkonfirmasi ketersediaan</li>
                  <li>Anda akan menerima notifikasi approval/rejection</li>
                  <li>Jika approved, Anda dapat melanjutkan ke pembayaran</li>
                </ol>
              </div>
            )}

            {paymentError && <div className={styles.errorAlert}>{paymentError}</div>}

            {/* 6. Tombol Navigasi (Beda Admin & Customer) */}
            <div className={styles.navigationRow}>
              {isAdmin ? (
                <>
                  <Button
                    variant="red"
                    onClick={() => handleOpenAdminModal('Ditolak')}
                    disabled={isSubmitting}
                  >
                    <XCircle size={18} /> Tolak Pesanan
                  </Button>

                  <Button
                    variant="yellowDarkText"
                    onClick={() => handleOpenAdminModal('Disetujui')}
                    disabled={isSubmitting}
                  >
                    <CheckCircle2 size={18} /> Setujui Pesanan
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" onClick={onPrev} disabled={isSubmitting}>
                    <ChevronLeft size={18} /> Kembali
                  </Button>
                  <Button
                    variant="yellowDarkText"
                    className={styles.nextBtn}
                    onClick={handleOpenSubmitModal}
                    disabled={!agreed || isSubmitting}
                  >
                    Simpan Booking <ChevronRight size={18} />
                  </Button>
                </>
              )}
            </div>
          </Card>
        )}

        {/* 7. Hero Card Sukses setelah Submit */}
        {isSubmitted && (
          <Card variant="softGradient" className={styles.heroCard}>
            <div className={bookingStatus === 'cancelled' ? styles.cancelledIconWrapper : styles.successIconWrapper}>
              {bookingStatus === 'cancelled' ? <FaCircleXmark size={32} /> : <FaCircleCheck size={32} />}
            </div>

            {bookingStatus !== 'cancelled' && (
              <div className={styles.badgeSuccess}>BOOKINGAN BERHASIL DIKIRIM</div>
            )}

            <h2 className={styles.heroTitle}>
              {bookingStatus === 'cancelled' ? 'Pesanan di Batalkan' : 'Pesanan Berhasil Dibuat!'}
            </h2>

            <p className={styles.heroSubtitle}>
              {bookingStatus === 'cancelled'
                ? 'Pesanan Tidak tersedia / Kadaluarsa, Pesanan Telah di Batalkan.'
                : bookingStatus === 'finished'
                  ? 'Terima kasih, pesanan Anda telah selesai.'
                : bookingStatus === 'verifying'
                  ? 'Bukti pembayaran Anda sudah diterima dan sedang diverifikasi oleh admin.'
                  : 'Pesanan anda berhasil tercatat dalam sistem dan kini sedang menunggu persetujuan serta konfirmasi dari admin untuk memastikan ketersedian ruangan.'}
            </p>

            <div className={styles.gridSummaryContainer}>
              <div className={styles.summaryGridBox}>
                <div className={styles.summaryItem}>
                  <span className={styles.summaryLabel}>NOMOR BOOKINGAN</span>
                  {['approved', 'pending', 'verifying', 'finished'].includes(bookingStatus) ? (
                    <div className={styles.copyRow}>
                      <strong className={styles.summaryValueTitle}>
                        {formData.bookingNumber || 'BKG-XXXX-XXXX'}
                      </strong>
                      <button
                        type="button"
                        className={styles.copyBtnInline}
                        onClick={() => handleCopy(formData.bookingNumber || '')}
                      >
                        <Copy size={14} /> {copiedText === formData.bookingNumber ? 'Tersalin' : 'Salin'}
                      </button>
                    </div>
                  ) : (
                    <span className={styles.summaryValueTitle}>Akan muncul setelah pembayaran!</span>
                  )}
                </div>

                <div className={styles.summaryItem}>
                  <span className={styles.summaryLabel}>STATUS PEMESANAN</span>
                  {bookingStatus === 'cancelled' ? (
                    <div className={styles.statusApprovalBadge}><XCircle size={14} /> Di Batalkan Admin</div>
                  ) : bookingStatus === 'approved' ? (
                    <div className={styles.statusApprovalBadge}>
                      <CheckCircle2 size={14} /> {isPaid ? 'Pembayaran Lunas, Pesanan Diproses' : 'Telah Disetujui Oleh Admin'}
                    </div>
                  ) : bookingStatus === 'finished' ? (
                    <div className={styles.statusApprovalBadge}><CheckCircle2 size={14} /> Pesanan Selesai</div>
                  ) : bookingStatus === 'verifying' ? (
                    <div className={styles.statusApprovalBadge}><ClockFading size={16} /> Verifikasi Pembayaran</div>
                  ) : (
                    <div className={styles.statusApprovalBadge}><ClockFading size={16} /> Menunggu Konfirmasi</div>
                  )}
                </div>

                <div className={styles.summaryItem}>
                  <span className={styles.summaryLabel}>RUANGAN TERPILIH</span>
                  <strong className={styles.summaryValueTitle}>{ruangan.name}</strong>
                  <span className={styles.summaryValueSub}>{ruangan.subName}</span>
                </div>

                <div className={styles.summaryItem}>
                  <span className={styles.summaryLabel}>JADWAL & TOTAL BIAYA</span>
                  <strong className={styles.summaryValueTitle}>
                    {formattedDateShort}, {checkIn} - {checkOut} WIB
                  </strong>
                  <span className={styles.summaryPriceText}>Total: Rp {totalPrice.toLocaleString('id-ID')}</span>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* 8. Card Pembayaran (Cuma muncul pas approved) */}
        {/* 8b. Bukti sudah dikirim, menunggu verifikasi admin */}
        {bookingStatus === 'verifying' && (
          <Card variant="noBorder" className={styles.paymentCard}>
            <div className={styles.submittedInfoCard}>
              <div className={styles.submittedInfoIconBox}><Megaphone size={18} /></div>
              <div className={styles.submittedInfoText}>
                <h4>Informasi</h4>
                <p>Bukti pembayaran sudah diterima. Admin sedang memverifikasi pembayaran Anda.</p>
              </div>
            </div>

            <div className={styles.instructionBox}>
              <span className={styles.sectionTitle}>Metode Pembayaran</span>
              <p className={styles.instructionText}>{formData.paymentMethodName || 'Transfer Manual'}</p>
            </div>

            <div className={styles.instructionBox}>
              <span className={styles.sectionTitle}>Status Pembayaran</span>
              <p className={styles.instructionText}>Menunggu Verifikasi Admin</p>
            </div>

            <div className={styles.instructionBox}>
              <span className={styles.sectionTitle}>Bukti Pembayaran</span>
              {toFileUrl(formData.paymentProofUrl) ? (() => {
                const url = toFileUrl(formData.paymentProofUrl);
                const { name, ext, isImage } = getFileInfo(formData.paymentProofUrl);
                return (
                  <>
                    {isImage && (
                      <a href={url} target="_blank" rel="noreferrer">
                        <img
                          src={url}
                          alt="Bukti pembayaran"
                          style={{ maxWidth: 280, width: '100%', height: 'auto', display: 'block', margin: '8px 0 12px', borderRadius: 8 }}
                        />
                      </a>
                    )}
                    <div
                      style={{
                        display: 'flex', alignItems: 'center', gap: 12,
                        padding: 12, border: '1px solid #E5E7EB', borderRadius: 12,
                        maxWidth: 300, background: '#fff',
                      }}
                    >
                      <span
                        style={{
                          padding: '10px 8px', borderRadius: 8, background: '#F9FAFB',
                          color: '#EF4444', fontWeight: 700, fontSize: 12,
                        }}
                      >
                        {ext || 'FILE'}
                      </span>
                      <span style={{ flex: 1, fontWeight: 600, fontSize: 13, wordBreak: 'break-all' }}>{name}</span>
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        download={name}
                        title="Unduh"
                        style={{
                          width: 32, height: 32, borderRadius: '50%', background: '#F3F4F6',
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#374151',
                        }}
                      >
                        <Download size={16} />
                      </a>
                    </div>
                  </>
                );
              })() : (
                <p className={styles.instructionText}>Bukti tidak tersedia.</p>
              )}
            </div>

            {isAdmin && onVerifyPayment && isRejectingPayment && (
              <div className={styles.cancelFormBox}>
                <span className={styles.cancelTitle}>Alasan Penolakan Pembayaran:</span>
                <Textarea
                  placeholder="Contoh: bukti buram atau nominal tidak sesuai..."
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                />
                <div className={styles.adminActionGroup}>
                  <Button
                    variant="outlineYellowDarkText"
                    onClick={() => { setIsRejectingPayment(false); setRejectReason(''); }}
                  >
                    Batal
                  </Button>
                  <Button
                    variant="red"
                    disabled={!rejectReason.trim()}
                    onClick={() => handleOpenVerifyPaymentModal('Ditolak')}
                  >
                    Kirim Penolakan
                  </Button>
                </div>
              </div>
            )}

            {isAdmin && onVerifyPayment && !isRejectingPayment && (
              <div className={styles.adminActionGroup}>
                <Button
                  variant="red"
                  onClick={() => setIsRejectingPayment(true)}
                >
                  Tolak Pembayaran
                </Button>
                <Button
                  variant="yellowDarkText"
                  onClick={() => handleOpenVerifyPaymentModal('Lunas')}
                >
                  Verifikasi Lunas
                </Button>
              </div>
            )}
          </Card>
        )}
        {bookingStatus === 'approved' && isPaid && (
          <Card variant="noBorder" className={styles.paymentCard}>
            <div className={styles.submittedInfoCard}>
              <div className={styles.submittedInfoIconBox}><CheckCircle2 size={18} /></div>
              <div className={styles.submittedInfoText}>
                <h4>Pembayaran Lunas</h4>
                <p>Pembayaran Anda sudah diverifikasi admin. Pesanan sedang diproses.</p>
              </div>
            </div>
          </Card>
        )}

        {bookingStatus === 'approved' && !isPaid && (
          <Card variant="noBorder" className={styles.paymentCard}>
            <div className={styles.submittedInfoCard}>
              <div className={styles.submittedInfoIconBox}><Megaphone size={18} /></div>
              <div className={styles.submittedInfoText}>
                <h4>Informasi</h4>
                <p>Bookingan berhasil disetujui oleh admin, segera lakukan pembayaran melalui Nomor Rekening di bawah ini.</p>
              </div>
            </div>

            <div className={styles.vaHeader}>
              <div className={styles.bankMeta}>
                <div className={styles.bankIconWrapper}><Landmark size={24} /></div>
                <div>
                  <h3 className={styles.bankTitle}>{bankName}</h3>
                  <p className={styles.bankSubtitle}>Konfirmasi Pesanan Dalam 24 jam</p>
                </div>
              </div>
              <div className={styles.statusBadge}>
                <Clock size={12} color="var(--color-amber)" />
                <span>Menunggu Pembayaran</span>
              </div>
            </div>

            <div className={styles.billGrid}>
              <div className={styles.billCard}>
                <div className={styles.billMetaLabel}>Total Tagihan</div>
                <div className={styles.billAmount}>Rp {totalPrice.toLocaleString('id-ID')}</div>
              </div>
              <div className={styles.statusCard}>
                <div className={styles.billMetaLabel}>Batas Waktu Pembayaran</div>
                <div className={styles.timerCount}>{deadlineMs ? formatTime(timeLeft) : '-'}</div>
              </div>
            </div>

            <div className={styles.vaNumberSection}>
              <label className={styles.sectionLabel}>Nomor Rekening</label>
              <div className={styles.vaInputWrapper}>
                <span className={styles.vaNumberText}>{accountNumber}</span>
                {accountNumber !== 'Belum Tersedia' && (
                  <Button
                    variant="yellowDarkText"
                    className={styles.copyBtn}
                    onClick={() => handleCopy(accountNumber)}
                  >
                    <Copy size={14} />
                    {copiedText === accountNumber ? 'Tersalin' : 'Salin'}
                  </Button>
                )}
              </div>
            </div>

            <div className={styles.instructionBox}>
              <span className={styles.sectionTitle}>Instruksi Singkat</span>
              <p className={styles.instructionText}>
                Transfer melalui ATM, m-Banking, E-Wallet menggunakan Nomor Rekening di atas. Simpan bukti transaksi Anda.
              </p>
            </div>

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

            <div className={styles.navigationRow}>
              <Button
                variant="outlineYellowDarkText"
                className={styles.backBtn}
                onClick={onPrev}
              >
                <ChevronLeft size={16} /> Kembali
              </Button>

              <Button
                variant="yellowDarkText"
                onClick={handleOpenPaymentModal}
                disabled={!paymentProof || isSubmittingPayment}
              >
                Konfirmasi Bookingan <ChevronRight size={16} />
              </Button>
            </div>
          </Card>
        )}
      </div>
      <ActionModal
        open={!!actionModal}
        type={actionModal?.type}
        variant={actionModal?.variant}
        icon={actionModal?.icon}
        title={actionModal?.title}
        message={actionModal?.message}
        confirmText={actionModal?.confirmText}
        onConfirm={handleActionModalConfirm}
        onClose={() => {
          if (isConfirming || isSubmitting || isSubmittingPayment) return;

          const modal = actionModal;

          setActionModal(null);

          if (modal?.type !== 'feedback') return;

          if (
            modal.actionType === 'booking-success' ||
            modal.actionType === 'payment-success'
          ) {
            navigate(ROUTES.MY_ORDERS, { replace: true });
            return;
          }

          navigate(-1);
        }}
        isLoading={isConfirming || isSubmitting || isSubmittingPayment}
      />
    </>
  );
}