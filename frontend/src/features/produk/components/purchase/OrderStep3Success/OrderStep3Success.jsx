import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Copy, BadgeCheck, Landmark, Truck, Megaphone, XCircle, CircleCheck,
  CheckCircle2, ClockFading, ArrowLeft, Download, Send, RefreshCw
} from 'lucide-react';
import { FaCircleCheck, FaCircleXmark } from 'react-icons/fa6';

import OrderStep3SuccessSkeleton from './OrderStep3SuccessSkeleton';
import ActionModal from '@/components/ui/ActionModal/ActionModal';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Textarea from '@/components/ui/Textarea/Textarea';
import Badge from '@/components/ui/Badge/Badge';
import apiClient from '@/lib/apiClient';
import KirimInvoiceModal from '../KirimInvoiceModal/KirimInvoiceModal';
import formatOrderNumber from '@/utils/formatOrderNumber';
import styles from './OrderStep3Success.module.css';

// Origin backend tanpa "/api" (path bukti dari DB berbentuk /storage/...)
const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/api\/?$/, '');
const isPlaceholderProof = (path) => /^PAYMENT-GATEWAY/i.test(String(path || ''));

const toFileUrl = (path) =>
  !path || isPlaceholderProof(path)
    ? null
    : /^https?:/.test(path)
      ? path
      : `${API_ORIGIN}${path}`;

const PAYMENT_STATUS_LABEL = {
  Lunas: 'Terverifikasi / Lunas',
  'Menunggu Pembayaran': 'Menunggu Pembayaran',
  'Menunggu Verifikasi': 'Menunggu Verifikasi Admin',
  Ditolak: 'Ditolak',
  Dibatalkan: 'Dibatalkan',
};

export default function OrderStep3Success({
  idPengajuan,
  orderDetails: orderDetailsProps = {},
  paymentProof,
  bookingStatus,
  paymentStatus,
  cancelServerError = '',
  onCheckOrder,
  onCancelOrder,
  isAdmin = false,
  isDirektur = false,
  isCustom = false,
  onApproveOrder,
  onVerifyPayment,
  onRejectOrder,
}) {
  const navigate = useNavigate();

  const [actionModal, setActionModal] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [detailData, setDetailData] = useState(null);
  const [loading, setLoading] = useState(!!idPengajuan);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (idPengajuan) {
      setLoading(true);
      apiClient.get(`/pengajuan-layanan/${idPengajuan}`)
        .then((res) => setDetailData(res.data.data))
        .catch((err) => console.error('Gagal narik detail:', err))
        .finally(() => setLoading(false));
    }
  }, [idPengajuan, refreshKey]);

  const orderDetails = {
    orderId: orderDetailsProps.orderId || '-',
    orderDate: orderDetailsProps.orderDate || '-',
    bookingNumber: orderDetailsProps.bookingNumber || '-',
    paymentMethod: orderDetailsProps.paymentMethod || '-',
    shippingMethod: orderDetailsProps.shippingMethod || '-',
    recipientName: orderDetailsProps.recipientName || '-',
    recipientPhone: orderDetailsProps.recipientPhone || '-',
    shippingAddress: orderDetailsProps.shippingAddress || '-',
    notes: orderDetailsProps.notes || '-',
    ...orderDetailsProps,
  };

  if (detailData) {
    const nomorPesanan = formatOrderNumber(detailData.id_pengajuan, detailData.created_at);
    orderDetails.orderId = nomorPesanan;
    orderDetails.bookingNumber = nomorPesanan;
    orderDetails.orderDate = detailData.created_at
      ? new Date(detailData.created_at).toLocaleDateString('id-ID', {
          day: '2-digit', month: 'short', year: 'numeric',
        })
      : orderDetails.orderDate;

    const metode =
      detailData.pembayaran?.metode_pembayaran ||
      detailData.pembayaran?.metodePembayaran;

    orderDetails.paymentMethod = metode?.nama_metode || orderDetails.paymentMethod;
    orderDetails.shippingMethod = detailData.shipping_method_name || orderDetails.shippingMethod;
    orderDetails.recipientName = detailData.user?.nama_user || orderDetails.recipientName;
    orderDetails.recipientPhone = detailData.user?.no_telp || orderDetails.recipientPhone;
    const alamatOrder = detailData.alamat_pengiriman
      ? [
          detailData.alamat_pengiriman,
          detailData.nama_kecamatan,
          detailData.nama_kota,
          detailData.nama_provinsi,
          detailData.kode_pos,
        ].filter(Boolean).join(', ')
      : null;

    orderDetails.shippingAddress =
      alamatOrder || detailData.user?.alamat || orderDetails.shippingAddress;
    orderDetails.notes = detailData.keterangan || orderDetails.notes;
  }

  // Bukti dari database (dilihat admin) -> fallback ke file lokal milik customer
  const proofUrl = toFileUrl(detailData?.pembayaran?.bukti_pembayaran);
  const proofIsImage = proofUrl ? /\.(jpe?g|png|webp|gif)$/i.test(proofUrl) : false;
  const proofName = proofUrl ? decodeURIComponent(proofUrl.split('/').pop()) : '';

  // Penolakan admin
  const [isRejecting, setIsRejecting] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectError, setRejectError] = useState('');
  const [sentReason, setSentReason] = useState('');
  const shownReason = sentReason || detailData?.catatan_verifikasi || '';
  const isCustomApproved = isCustom && bookingStatus === 'approved';
  const menungguBayar = paymentStatus === 'Menunggu Verifikasi';
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const STATUS_LUNAS = ['Lunas', 'Terverifikasi', 'Disetujui'];
  const sudahBayar = STATUS_LUNAS.includes(detailData?.pembayaran?.status_verifikasi);
  const sudahDikirim = Boolean(detailData?.invoice_dikirim_at);
  const bisaKirimInvoice = isAdmin && isCustomApproved && Boolean(detailData) && !sudahBayar;
  const [rejectMode, setRejectMode] = useState('payment'); // 'payment' | 'order'

  const handleSendReject = () => {
    const text = rejectReason.trim();

    if (!text) {
      setRejectError('Alasan penolakan wajib diisi');
      return;
    }

    setRejectError('');

    setActionModal({
      type: 'confirmation',
      variant: 'danger',
      icon: XCircle,
      title: 'Tolak Pesanan?',
      message: 'Apakah kamu yakin ingin menolak pesanan produk ini?',
      confirmText: 'Tolak Pesanan',
      actionType: 'reject',
      reason: text,
    });
  };

  // Pembatalan oleh customer
  const [isCanceling, setIsCanceling] = useState(false);
  const [cancelReason, setCancelReason] = useState('');
  const [cancelError, setCancelError] = useState('');
  const [copiedText, setCopiedText] = useState('');

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const handleConfirmCancel = () => {
    if (!cancelReason.trim()) {
      setCancelError('Alasan pembatalan wajib diisi');
      return;
    }
    setCancelError('');
    onCancelOrder(cancelReason);
  };

  if (loading) {
    return (
      <OrderStep3SuccessSkeleton
        isAdmin={isAdmin}
        isDirektur={isDirektur}
      />
    );
  }

  const handleOpenApproveModal = () => {
    setActionModal({
      type: 'confirmation',
      variant: 'success',
      icon: CircleCheck,
      title: 'Setujui Pesanan?',
      message: 'Apakah kamu yakin ingin menyetujui pengajuan pesanan produk ini?',
      confirmText: 'Setujui',
      actionType: 'approve',
    });
  };

  const handleOpenVerifyPaymentModal = () => {
    setActionModal({
      type: 'confirmation',
      variant: 'success',
      icon: CircleCheck,
      title: 'Verifikasi Pembayaran?',
      message: 'Pastikan bukti transfer sudah sesuai dengan total tagihan. Pembayaran akan ditandai Lunas dan pesanan diproses.',
      confirmText: 'Verifikasi',
      actionType: 'verify-payment',
    });
  };

  const handleSendRejectPayment = () => {
    const text = rejectReason.trim();
    if (!text) {
      setRejectError('Alasan penolakan wajib diisi');
      return;
    }
    setRejectError('');

    setActionModal({
      type: 'confirmation',
      variant: 'danger',
      icon: XCircle,
      title: 'Tolak Pembayaran?',
      message: 'Customer akan diminta mengunggah ulang bukti pembayaran.',
      confirmText: 'Tolak Pembayaran',
      actionType: 'reject-payment',
      reason: text,
    });
  };

  const handleConfirmAdminAction = async () => {
    if (isVerifying || !actionModal?.actionType) return;

    setIsVerifying(true);

    try {
      const type = actionModal.actionType;
      const isPayment = type === 'verify-payment' || type === 'reject-payment';

      let success;
      if (type === 'approve') success = await onApproveOrder?.();
      else if (type === 'verify-payment') success = await onVerifyPayment?.('Lunas');
      else if (type === 'reject-payment') success = await onVerifyPayment?.('Ditolak', actionModal.reason);
      else success = await onRejectOrder?.(actionModal.reason);

      if (success) {
        const isApproved = type === 'approve' || type === 'verify-payment';

        setIsRejecting(false);

        setActionModal({
          type: 'feedback',
          variant: isApproved ? 'success' : 'danger',
          icon: isApproved ? CircleCheck : XCircle,
          title: isPayment
            ? (isApproved ? 'Pembayaran Terverifikasi!' : 'Pembayaran Ditolak!')
            : isApproved
              ? 'Pesanan Berhasil Disetujui!'
              : 'Pesanan Berhasil Ditolak!',
          message: isPayment
            ? (isApproved
                ? 'Pembayaran ditandai Lunas dan pesanan akan diproses.'
                : 'Customer dapat mengunggah ulang bukti pembayaran.')
            : isApproved
              ? 'Pengajuan pesanan produk berhasil disetujui.'
              : 'Pengajuan pesanan produk berhasil ditolak.',
          actionType: 'admin-verification',
        });
      }
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <>
      <div className={styles.stepContainer}>
        <Card variant="softGradient" className={styles.heroCard}>
          <div className={bookingStatus === 'cancelled' ? styles.cancelledIconWrapper : styles.successIconWrapper}>
            {bookingStatus === 'cancelled' ? <FaCircleXmark size={32} /> : <FaCircleCheck size={32} />}
          </div>

          <h2 className={styles.heroTitle}>
            {bookingStatus === 'cancelled' ? 'Pesanan dibatalkan' : 'Pesanan Berhasil Dibuat!'}
          </h2>

          <p className={styles.heroSubtitle}>
            {bookingStatus === 'cancelled'
              ? 'Pesanan Tidak tersedia / Kadaluarsa, Pesanan Telah dibatalkan.'
              : isCustomApproved
                ? 'Pesanan Anda telah diverifikasi dan disetujui oleh admin. Pesanan akan segera diproses.'
                : isCustom
                  ? 'Terima kasih atas pesanan Anda. Pesanan anda sedang menunggu verifikasi admin dan akan segera di proses.'
                  : 'Terima kasih atas pesanan Anda. Pembayaran telah dikonfirmasi dan pesanan sedang diproses.'}
          </p>

          {bookingStatus === 'cancelled' ? (
            <div className={styles.badgeCancelled}>
              <XCircle size={14} /> Pesanan dibatalkan Admin
            </div>
          ) : !isCustom ? (
            <div className={styles.badgeLunas}>
              <BadgeCheck size={14} /> Pembayaran Lunas
            </div>
          ) : null}

          <div className={styles.gridSummaryContainer}>
            <div className={styles.summaryGridBox}>
              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>NOMOR PESANAN</span>
                <div className={styles.copyRow}>
                  <strong className={styles.summaryValueTitle}>{orderDetails.bookingNumber}</strong>
                  <button type="button" className={styles.copyBtnInline} onClick={() => handleCopy(orderDetails.bookingNumber)}>
                    <Copy size={14} /> {copiedText === orderDetails.bookingNumber ? 'Tersalin' : 'Salin'}
                  </button>
                </div>
              </div>

              <div className={styles.summaryItem}>
                <span className={styles.summaryLabel}>STATUS PEMESANAN</span>
                {bookingStatus === 'cancelled' ? (
                  <div className={styles.statusApprovalBadge}><XCircle size={14} /> Dibatalkan Admin</div>
                ) : bookingStatus === 'approved' ? (
                  <div className={styles.statusApprovalBadge}><CheckCircle2 size={14} /> Telah Disetujui Oleh Admin</div>
                ) : (
                  <div className={styles.statusApprovalBadge}><ClockFading size={16} /> Menunggu Konfirmasi</div>
                )}
              </div>
            </div>
          </div>
        </Card>

        <Card variant="noBorder" className={styles.detailCard}>
          <div className={styles.gridHeader}>
            <div>
              <div className={styles.labelHint}>Nomor Pesanan</div>
              <div className={styles.orderNumber}>{orderDetails.orderId}</div>
            </div>
            <div>
              <div className={styles.labelHint}>Tanggal Pesanan</div>
              <div className={styles.orderDate}>{orderDetails.orderDate}</div>
            </div>
          </div>

          <div className={styles.gridHeader}>
            {!isCustom && (
              <div className={styles.metaItem}>
                <div className={styles.labelHint}>Metode Pembayaran</div>
                <div className={styles.metaTitleRow}>
                  <Landmark size={16} className={styles.metaIcon} />
                  {orderDetails.paymentMethod}
                </div>
                <span className={styles.statusText}>
                  Status: {PAYMENT_STATUS_LABEL[paymentStatus] ?? '-'}
                </span>
              </div>
            )}

            <div className={styles.metaItem}>
              <div className={styles.labelHint}>Metode Pengiriman</div>
              <div className={styles.metaTitleRow}>
                <Truck size={17} className={styles.metaIcon} />
                {orderDetails.shippingMethod}
              </div>
            </div>
          </div>

          <div className={styles.addressSection}>
            <div className={styles.labelHint}>Alamat Pengiriman</div>
            <div className={styles.addressName}>{orderDetails.recipientName}</div>
            <div className={styles.addressPhone}>No Telp / Whatsapp ({orderDetails.recipientPhone})</div>
            <p className={styles.addressFull}>{orderDetails.shippingAddress}</p>
          </div>

          <div className={styles.notesSection}>
            <div className={styles.labelHint}>Catatan:</div>
            <p className={styles.addressFull}>{orderDetails.notes}</p>
          </div>

          {/* Bukti pembayaran dari database (admin & customer yang membuka ulang pesanan) */}
          {proofUrl && (
            <div className={styles.proofSection}>
              <span className={styles.labelHint}>Bukti Pembayaran</span>

              {proofIsImage && (
                <a href={proofUrl} target="_blank" rel="noreferrer">
                  <img
                    src={proofUrl}
                    alt="Bukti pembayaran"
                    style={{ maxWidth: 280, width: '100%', borderRadius: 8, margin: '8px 0', display: 'block' }}
                  />
                </a>
              )}

              <div className={styles.fileCard}>
                <div className={styles.fileCardLeft}>
                  <div className={styles.extensionBadge}>{proofName.split('.').pop().toUpperCase()}</div>
                  <div className={styles.fileDetails}>
                    <span className={styles.fileName}>{proofName}</span>
                  </div>
                </div>
                <div className={styles.fileActions}>
                  <a
                    href={proofUrl}
                    target="_blank"
                    rel="noreferrer"
                    download
                    className={styles.iconBtn}
                    title="Buka / unduh"
                  >
                    <Download size={16} />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Fallback: file lokal customer yang belum tersimpan di database */}
          {!proofUrl && paymentProof && (
            <div className={styles.proofSection}>
              <span className={styles.labelHint}>Bukti Pembayaran</span>
              <div className={styles.fileCard}>
                <div className={styles.fileCardLeft}>
                  <div className={styles.extensionBadge}>{paymentProof.name.split('.').pop().toUpperCase()}</div>
                  <div className={styles.fileDetails}>
                    <span className={styles.fileName}>{paymentProof.name}</span>
                    <span className={styles.fileSize}>{(paymentProof.size / 1024).toFixed(2)} KB</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Alasan penolakan yang sudah tersimpan */}
          {bookingStatus === 'cancelled' && shownReason && (
            <div className={styles.cancelFormBox}>
              <span className={styles.cancelTitle}>Alasan Penolakan / Pembatalan:</span>
              <p className={styles.addressFull}>{shownReason}</p>
            </div>
          )}

          {/* Kolom alasan saat admin menekan "Tolak Pesanan" */}
          {isAdmin && isRejecting && bookingStatus === 'pending' && (
            <div className={styles.cancelFormBox}>
              {menungguBayar && (
                <div className={styles.rejectOptions}>
                  <label
                    className={`${styles.rejectOption} ${rejectMode === 'payment' ? styles.rejectOptionActive : ''}`}
                  >
                    <input
                      type="radio"
                      name="rejectMode"
                      checked={rejectMode === 'payment'}
                      onChange={() => setRejectMode('payment')}
                    />
                    <span className={styles.rejectOptionText}>
                      <strong>Bukti pembayaran bermasalah</strong>
                      <small>Customer boleh mengunggah ulang bukti.</small>
                    </span>
                  </label>
                  <label
                    className={`${styles.rejectOption} ${rejectMode === 'order' ? styles.rejectOptionActive : ''}`}
                  >
                    <input
                      type="radio"
                      name="rejectMode"
                      checked={rejectMode === 'order'}
                      onChange={() => setRejectMode('order')}
                    />
                    <span className={styles.rejectOptionText}>
                      <strong>Batalkan pesanan</strong>
                      <small>Dibatalkan total (misalnya stok habis). Dana dikembalikan manual.</small>
                    </span>
                  </label>
                </div>
              )}
              <span className={styles.cancelTitle}>
                {menungguBayar
                  ? (rejectMode === 'order' ? 'Alasan Pembatalan Pesanan:' : 'Alasan Penolakan Pembayaran:')
                  : 'Alasan Penolakan:'}
              </span>
              <Textarea
                placeholder="Tuliskan alasan penolakan pesanan ini..."
                value={rejectReason}
                onChange={(e) => {
                  setRejectReason(e.target.value);
                  if (e.target.value.trim()) setRejectError('');
                }}
                className={styles.inputWrapper}
                error={rejectError}
              />
            </div>
          )}

          {!isCanceling && !isRejecting && bookingStatus !== 'cancelled' && (
            <div className={styles.submittedInfoCard}>
              <div className={styles.submittedInfoIconBox}><Megaphone size={18} /></div>
              <div className={styles.submittedInfoText}>
                <h4>Informasi</h4>
                <p>
                  {isCustomApproved
                    ? 'Pesanan telah disetujui admin dan akan segera diproses.'
                    : isCustom
                      ? 'Pesanan sedang menunggu verifikasi admin dan akan segera diproses.'
                      : bookingStatus === 'approved'
                        ? 'Pesanan telah disetujui admin, cek pesanan segera.'
                        : paymentStatus === 'Lunas'
                          ? 'Pembayaran berhasil, pesanan sedang menunggu persetujuan dan segera diproses.'
                          : paymentStatus === 'Ditolak'
                            ? `Pembayaran ditolak admin.${shownReason ? ` Alasan: ${shownReason}.` : ''} Silakan unggah ulang bukti pembayaran.`
                            : menungguBayar
                              ? 'Bukti pembayaran sudah dikirim, menunggu verifikasi admin.'
                              : 'Pesanan belum dibayar.'}
                </p>
              </div>
            </div>
          )}

          {isCanceling && (
            <div className={styles.cancelFormBox}>
              <span className={styles.cancelTitle}>Alasan Pembatalan Pesanan:</span>
              <Textarea
                placeholder="Tuliskan alasan pembatalan pesanan Anda..."
                value={cancelReason}
                onChange={(e) => { setCancelReason(e.target.value); if (e.target.value.trim()) setCancelError(''); }}
                className={styles.inputWrapper}
                error={cancelError || cancelServerError}
              />
            </div>
          )}

          <div className={styles.actionRow}>
            {(isAdmin || isDirektur) && (
              <Button variant="outlineYellowDarkText" onClick={() => navigate(-1)}>
                <ArrowLeft size={16} /> Kembali
              </Button>
            )}

            {isAdmin && menungguBayar && bookingStatus === 'pending' ? (
              isRejecting ? (
                <div className={styles.adminActionGroup}>
                  <Button
                    variant="outlineYellowDarkText"
                    onClick={() => {
                      setIsRejecting(false);
                      setRejectError('');
                    }}
                  >
                    Batal
                  </Button>
                  <Button
                    variant="red"
                    onClick={rejectMode === 'order' ? handleSendReject : handleSendRejectPayment}
                    disabled={!rejectReason.trim()}
                  >
                    Kirim Penolakan <Send size={16} />
                  </Button>
                </div>
              ) : (
                <div className={styles.adminActionGroup}>
                  <Button
                    variant="red"
                    onClick={() => { setRejectMode('payment'); setIsRejecting(true); }}
                  >
                    Tolak <Send size={16} />
                  </Button>
                  <Button variant="yellowDarkText" onClick={handleOpenVerifyPaymentModal}>
                    Verifikasi Pembayaran <CircleCheck size={16} />
                  </Button>
                </div>
              )
            ) : isAdmin && bookingStatus === 'pending' ? (
              isRejecting ? (
                <div className={styles.adminActionGroup}>
                  <Button
                    variant="outlineYellowDarkText"
                    onClick={() => {
                      setIsRejecting(false);
                      setRejectError('');
                    }}
                  >
                    Batal
                  </Button>

                  <Button
                    variant="red"
                    onClick={handleSendReject}
                    disabled={!rejectReason.trim()}
                  >
                    Kirim Penolakan <Send size={16} />
                  </Button>
                </div>
              ) : (
                <div className={styles.adminActionGroup}>
                  {!isCustom && (
                    <Button
                      variant="red"
                      onClick={() => setIsRejecting(true)}
                    >
                      Tolak Pesanan <Send size={16} />
                    </Button>
                  )}

                  <Button
                    variant="yellowDarkText"
                    onClick={handleOpenApproveModal}
                  >
                    Setujui Pesanan <CircleCheck size={16} />
                  </Button>
                </div>
              )
            ) : isAdmin && bookingStatus === 'approved' ? (
              <div className={styles.adminActionGroup}>
                {bisaKirimInvoice && (
                  <Button variant="yellowDarkText" onClick={() => setShowInvoiceModal(true)}>
                    {sudahDikirim ? 'Kirim Ulang Invoice' : 'Kirim Invoice'} <Send size={16} />
                  </Button>
                )}
                <Badge variant="successBorderless" size="large" icon={CheckCircle2}>
                  Pesanan Disetujui
                </Badge>
              </div>
            ) : isDirektur && bookingStatus === 'approved' ? (
              <Badge variant="successBorderless" size="large" icon={CheckCircle2}>
                Pesanan Disetujui Admin RTPU
              </Badge>
            ) : isDirektur && bookingStatus === 'pending' ? (
              <Badge variant="muted" size="large" hint="Anda tidak dapat menyetujui pesanan ini" icon={CheckCircle2}>
                Menunggu Persetujuan Admin RTPU
              </Badge>
            ) : !isAdmin && !isDirektur && bookingStatus === 'cancelled' ? (
              <Button variant="outlineYellowDarkText" onClick={() => navigate(-1)}>
                <ArrowLeft size={16} /> Kembali
              </Button>
            ) : !isAdmin && !isDirektur && isCustom ? (
              <>
                <Button variant="outlineYellowDarkText" onClick={() => navigate(-1)}>
                  <ArrowLeft size={16} /> Kembali
                </Button>

                {isCustomApproved ? (
                  <Badge variant="successBorderless" size="large" icon={CheckCircle2}>
                    Pesanan Disetujui
                  </Badge>
                ) : (
                  <Badge variant="secondary" size="large" icon={ClockFading}>
                    Menunggu Verifikasi
                  </Badge>
                )}
              </>
            ) : !isAdmin && !isDirektur && !isCanceling ? (
              <>
                <Button variant="yellowDarkText" onClick={() => setIsCanceling(true)}>
                  Batalkan Pesanan <XCircle size={16} />
                </Button>
                <Button variant="yellowDarkText" onClick={onCheckOrder}>
                  Cek Pesanan <CircleCheck size={16} />
                </Button>
              </>
            ) : (
              !isAdmin && !isDirektur && (
                <>
                  <Button variant="outlineYellowDarkText" className={styles.btnCancel} onClick={() => setIsCanceling(false)}>
                    <ArrowLeft size={16} /> Kembali
                  </Button>
                  <Button variant="yellowDarkText" className={styles.btnCheck} onClick={handleConfirmCancel}>
                    Konfirmasi Pembatalan <CircleCheck size={16} />
                  </Button>
                </>
              )
            )}
          </div>
        </Card>

        {showInvoiceModal && (
          <KirimInvoiceModal
            data={detailData}
            idPengajuan={idPengajuan}
            onClose={() => setShowInvoiceModal(false)}
            onSuccess={() => {
              setShowInvoiceModal(false);
              setRefreshKey((k) => k + 1);
            }}
          />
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
        cancelText="Batal"
        onConfirm={handleConfirmAdminAction}
        onClose={() => {
          if (isVerifying) return;

          const modal = actionModal;

          setActionModal(null);

          if (modal?.type === 'feedback') {
            navigate(-1);
          }
        }}
        isLoading={isVerifying}
      />
    </>
  );
}