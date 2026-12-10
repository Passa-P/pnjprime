import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Landmark, Clock, Copy, CheckCircle2, ArrowLeft, RefreshCw } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import OrderStep2PaymentSkeleton from './OrderStep2PaymentSkeleton';
import ActionModal from '@/components/ui/ActionModal/ActionModal';
import FileDropzone from '@/components/ui/FileDropzone/FileDropzone';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import styles from './OrderStep2Payment.module.css';

import { getManualPaymentMethodsApi, createMidtransVaApi } from '@/features/catalog/services/paymentService';
import apiClient from '@/lib/apiClient';

const PAYMENT_BANK = 'bca'; // 👈 BARU: bank yang diminta ke Midtrans

export default function OrderStep2Payment({
  vaDetails: vaDetailsProps = {},
  paymentProof,
  onUploadProof,
  onBack,
  onNext,
}) {
  const navigate = useNavigate();
  const [actionModal, setActionModal] = useState(null);
  const [manualMethods, setManualMethods] = useState([]);
  const [midtransVa, setMidtransVa] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Penentu manual / gateway: utamakan paymentFlow dari database (tipe_alur), fallback ke nama metode
  const flow = vaDetailsProps.paymentFlow; // 'manual' | 'gateway' | null
  const nameLower = vaDetailsProps.paymentMethod?.toLowerCase() || '';
  const isManual = flow ? flow === 'manual' : nameLower.includes('manual');
  const isGateway = flow ? flow === 'gateway' : nameLower.includes('gateway');

  // 👈 DIUBAH: Timer dihitung dari waktu_kadaluarsa di database.
  // Kalau kosong, hitung mundur 24 jam dari saat komponen dibuka.
  const [fallbackDeadline] = useState(() => Date.now() + 24 * 60 * 60 * 1000);
  const deadlineMs = vaDetailsProps.expiresAt
    ? new Date(vaDetailsProps.expiresAt).getTime()
    : fallbackDeadline;

  const calcTimeLeft = () => Math.max(0, Math.floor((deadlineMs - Date.now()) / 1000));
  const [timeLeft, setTimeLeft] = useState(calcTimeLeft);

  useEffect(() => {
    setTimeLeft(calcTimeLeft());
    const timerId = setInterval(() => setTimeLeft(calcTimeLeft()), 1000);
    return () => clearInterval(timerId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deadlineMs]);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // 1. TARIK DATA DARI API
  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      setLoading(true);
      try {
        if (isManual) {
          const data = await getManualPaymentMethodsApi();
          if (isMounted) setManualMethods(data);
        } else if (isGateway) {
          if (vaDetailsProps.savedVaNumber) {
            // 👈 BARU: pakai VA yang sudah tersimpan di database
            if (isMounted) {
              setMidtransVa({
                va_numbers: [{ bank: PAYMENT_BANK, va_number: vaDetailsProps.savedVaNumber }],
              });
            }
          } else {
            // Belum ada VA -> minta ke backend (backend menyimpan & memakai ulang VA yang sama)
            const uniqueOrderId = `${vaDetailsProps.orderId || Date.now()}-${Date.now().toString().slice(-4)}`;

            const payload = {
              order_id: uniqueOrderId,
              gross_amount: parseInt(String(vaDetailsProps.totalBill).replace(/[^0-9]/g, '')),
              bank: PAYMENT_BANK,
            };

            const response = await createMidtransVaApi(payload);
            const dataVa = response.data || response;

            if (isMounted) setMidtransVa(dataVa);
          }
        }
      } catch (err) {
        console.error("API Error:", err.response?.data || err);
        if (isGateway && isMounted) {
          setMidtransVa({
            va_numbers: [{ bank: 'bca', va_number: '8808 1234 5678 9012 (Simulasi)' }]
          });
        }
      } finally {
        // 👇 PASTIIN INI SELALU JALAN
        if (isMounted) setLoading(false); 
      }
    };

    fetchData();
    return () => { isMounted = false; };
  }, [isManual, isGateway, vaDetailsProps.orderId, vaDetailsProps.totalBill, vaDetailsProps.savedVaNumber]);

  // 2. LOGIKA AUTO-REDIRECT: CEK STATUS KE BACKEND TIAP 3 DETIK
  useEffect(() => {
    if (isGateway && vaDetailsProps.orderId) {
      setIsChecking(true);

      const intervalId = setInterval(async () => {
        try {
          const response = await apiClient.get(`/pembayaran/status/${vaDetailsProps.orderId}`);
          const data = response.data;

          if (data.success && data.status_verifikasi === 'Lunas') {
            clearInterval(intervalId); 
            setIsChecking(false);
            onNext(); 
          }
        } catch (error) {
          console.log("Menunggu status pembayaran...", error.message);
        }
      }, 3000);

      return () => clearInterval(intervalId);
    }
  }, [isGateway, vaDetailsProps.orderId, onNext]);

  // Kirim bukti ke server, status jadi Lunas, baru lanjut ke Step 3
  const handleConfirmManual = async () => {
    if (!paymentProof || submitting) return;

    setSubmitting(true);
    setSubmitError('');

    try {
      const body = new FormData();
      body.append('bukti_pembayaran', paymentProof);

      await apiClient.post(
        `/pengajuan-layanan/${vaDetailsProps.orderId}/bukti-pembayaran`,
        body,
        { headers: { 'Content-Type': 'multipart/form-data' } },
      );

      setActionModal({
        type: 'feedback',
        variant: 'success',
        icon: CheckCircle2,
        title: 'Bukti Pembayaran Berhasil Dikirim!',
        message: 'Bukti pembayaran berhasil dikirim dan sedang menunggu verifikasi admin.',
        confirmText: 'Kembali',
      });
    } catch (err) {
      console.error('Gagal kirim bukti:', err.response?.data || err.message);

      setSubmitError(
        err.response?.data?.message ||
          'Gagal mengirim bukti pembayaran. Silakan coba lagi.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Data Final
  const vaDetails = {
    confirmTime: 'Selesaikan pembayaran sebelum waktu habis',
    totalBill: 'Rp 0',
    orderId: vaDetailsProps.orderId || '-',
    displayOrderId: vaDetailsProps.displayOrderId || '-', // 👈 TAMBAHIN INI
    paymentMethod: '',
    shippingMethod: '',
    ...vaDetailsProps,
  };

  if (isGateway && midtransVa) {
    vaDetails.bankName = `Virtual Account ${midtransVa.va_numbers?.[0]?.bank?.toUpperCase() || 'Bank'}`;
    vaDetails.vaNumber = midtransVa.va_numbers?.[0]?.va_number || '-';
  } else if (isManual && manualMethods.length > 0) {
    const picked =
      manualMethods.find((m) => m.nama_metode === vaDetailsProps.paymentMethod) ||
      manualMethods[0];
    vaDetails.bankName = picked.nama_metode;
    vaDetails.vaNumber = picked.nomor_rekening;
  } else {
    vaDetails.bankName = 'Memuat data...';
    vaDetails.vaNumber = '...';
  }

  const [copied, setCopied] = useState(false);
  const handleCopyVa = () => {
    if (vaDetails.vaNumber !== '...') {
      navigator.clipboard.writeText(vaDetails.vaNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleOpenConfirmModal = () => {
    setActionModal({
      type: 'confirmation',
      variant: 'success',
      icon: CheckCircle2,
      title: 'Konfirmasi Pembayaran?',
      message: 'Apakah kamu yakin ingin mengirim bukti pembayaran ini?',
      confirmText: 'Konfirmasi',
    });
  };

  const handleActionModalConfirm = async () => {
    if (actionModal?.type === 'feedback') {
      navigate(ROUTES.MY_ORDERS, { replace: true });
      return;
    }

    await handleConfirmManual();
  };

  const handleActionModalClose = () => {
    if (submitting) return;

    const modal = actionModal;
    setActionModal(null);

    if (modal?.type === 'feedback') {
      navigate(ROUTES.MY_ORDERS, { replace: true });
    }
  };

  return (
    <>
      <Card variant="noBorder" className={styles.mainCard}>
        
        {loading && <OrderStep2PaymentSkeleton isManual={isManual} />}

        {!loading && (
          <>
            <div className={styles.vaHeader}>
              <div className={styles.bankMeta}>
                <div className={styles.bankIconWrapper}>
                  <Landmark size={24} />
                </div>
                <div>
                  <h3 className={styles.bankTitle}>{vaDetails.bankName}</h3>
                  <p className={styles.bankSubtitle}>{vaDetails.confirmTime}</p>
                </div>
              </div>
              <div className={styles.statusBadge}>
                <Clock size={12} color="var(--color-amber)" />
                <span>{isChecking ? 'Mengecek Pembayaran...' : 'Menunggu Pembayaran'}</span>
              </div>
            </div>

            <div className={styles.billGrid}>
              <div className={styles.billCard}>
                <div className={styles.billMetaLabel}>Total Tagihan</div>
                <div className={styles.billAmount}>{vaDetails.totalBill}</div>
              </div>
              <div className={styles.statusCard}>
                <div className={styles.billMetaLabel}>Batas Waktu Pembayaran</div>
                <div className={styles.timerCount} style={{ color: 'red', fontWeight: 'bold' }}>
                  {formatTime(timeLeft)}
                </div>
              </div>
            </div>

            <div className={styles.vaNumberSection}>
              <label className={styles.sectionLabel}>
                {isManual ? 'Nomor Rekening' : 'Nomor Virtual Account'}
              </label>
              <div className={styles.vaInputWrapper}>
                <span className={styles.vaNumberText}>{vaDetails.vaNumber}</span>
                <Button variant="yellowDarkText" className={styles.copyBtn} onClick={handleCopyVa}>
                  <Copy size={14} />
                  {copied ? 'Tersalin' : 'Salin'}
                </Button>
              </div>
            </div>

            <div className={styles.instructionBox}>
              <span className={styles.sectionTitle}>Instruksi Singkat</span>
              <p className={styles.instructionText}>
                {isManual 
                  ? 'Transfer melalui ATM atau m-Banking sesuai Nomor Rekening di atas. Lalu upload bukti transfer.' 
                  : 'Buka m-Banking, pilih Transfer ke Virtual Account, dan masukkan nomor VA di atas. Pembayaran akan otomatis terverifikasi.'}
              </p>
            </div>

            {/* 👇 UPLOAD BUKTI (HANYA UNTUK MANUAL / PRE-ORDER) */}
            {isManual && (
              <div className={styles.uploadSection}>
                <FileDropzone
                  label="Upload Bukti Pembayaran (Wajib)"
                  file={paymentProof}
                  onFileChange={onUploadProof}
                  accept=".jpg,.jpeg,.png"
                  hint="Format JPG, PNG (Maksimal 5 MB)"
                  imageOnly
                  maxFileSize={5 * 1024 * 1024}
                />
              </div>
            )}

            <div className={styles.miniSummaryGrid}>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>No Pesanan</span>
                {/* 👇 TAMPILIN displayOrderId (BRG-...) */}
                <span className={styles.summaryValue}>
                  {vaDetailsProps.displayOrderId || vaDetails.orderId}
                </span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Metode Pembayaran</span>
                <span className={styles.summaryValue}>
                  {isManual
                    ? 'Transfer Bank Manual'
                    : isGateway
                      ? 'Payment Gateway'
                      : (vaDetailsProps.paymentMethod || '-')}
                </span>
              </div>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>Metode Pengiriman</span>
                <span className={styles.summaryValue}>
                  {vaDetails.shippingMethod || '-'}
                </span>
              </div>
            </div>

            {submitError && (
              <p style={{ color: 'red', fontSize: '14px', margin: '0 0 12px' }}>{submitError}</p>
            )}

            <div className={styles.actionRow}>
              <Button variant="outlineYellowDarkText" className={styles.backBtn} onClick={onBack}>
                <ArrowLeft size={16} /> Kembali
              </Button>
              
              {isManual ? (
                <Button
                  variant="yellowDarkText"
                  className={styles.confirmBtn}
                  onClick={handleOpenConfirmModal}
                  disabled={!paymentProof || submitting}
                >
                  Konfirmasi Pesanan <CheckCircle2 size={16} />
                </Button>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#666', fontWeight: 'bold', fontSize: '14px' }}>
                  <RefreshCw className="animate-spin" size={18} />
                  Menunggu Pembayaran...
                </div>
              )}
            </div>
          </>
        )}
      </Card>

      <ActionModal
        open={!!actionModal}
        type={actionModal?.type}
        variant={actionModal?.variant}
        icon={actionModal?.icon}
        title={actionModal?.title}
        message={actionModal?.message}
        confirmText={actionModal?.confirmText}
        cancelText="Batal"
        onConfirm={handleActionModalConfirm}
        onClose={handleActionModalClose}
        isLoading={submitting}
      />
    </>
  );
}