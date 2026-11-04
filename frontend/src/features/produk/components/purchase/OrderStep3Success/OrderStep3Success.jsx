import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Copy,
  BadgeCheck,
  Landmark,
  Truck,
  Megaphone,
  XCircle,
  CircleCheck,
  CheckCircle2,
  ClockFading,
  ArrowLeft,
  Download,
  Send,
} from 'lucide-react';
import { FaCircleCheck, FaCircleXmark } from 'react-icons/fa6';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Textarea from '@/components/ui/Textarea/Textarea';
import Badge from '@/components/ui/Badge/Badge';
import styles from './OrderStep3Success.module.css';

export default function OrderStep3Success({
  orderDetails: orderDetailsProps = {},
  paymentProof,
  bookingStatus,
  onCheckOrder,
  onCancelOrder,
  isAdmin = false,
  isDirektur = false,
  onApproveOrder,
  onRejectOrder,
}) {
  const orderDetails = {
    orderId: 'BRG-2026-0081',
    orderDate: '20 Sep 2026',
    bookingNumber: 'BRG-2026-0081',
    paymentMethod: 'Transfer Bank',
    shippingMethod: 'Reguler - JNE',
    recipientName: 'Putrangr',
    recipientPhone: '0821-1123-9989',
    shippingAddress:
      'Jl. Merdeka No. 45, RT 03 / RW 05, Kel. Menteng, Kec. Menteng, Kota Jakarta Pusat, DKI Jakarta, 10310',
    notes: '-',
    ...orderDetailsProps,
  };

  const navigate = useNavigate();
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

  return (
    <div className={styles.stepContainer}>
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

        <h2 className={styles.heroTitle}>
          {bookingStatus === 'cancelled'
            ? 'Pesanan di Batalkan'
            : 'Pesanan Berhasil Dibuat!'}
        </h2>

        <p className={styles.heroSubtitle}>
          {bookingStatus === 'cancelled'
            ? 'Pesanan Tidak tersedia / Kadaluarsa, Pesanan Telah di Batalkan.'
            : 'Terima kasih atas pesanan Anda. Pembayaran telah dikonfirmasi dan pesanan sedang diproses.'}
        </p>

        {bookingStatus === 'cancelled' ? (
          <div className={styles.badgeCancelled}>
            <XCircle size={14} /> Pesanan di Batalkan Admin
          </div>
        ) : (
          <div className={styles.badgeLunas}>
            <BadgeCheck size={14} /> Pembayaran Lunas (Transfer Bank)
          </div>
        )}

        <div className={styles.gridSummaryContainer}>
          <div className={styles.summaryGridBox}>
            <div className={styles.summaryItem}>
              <span className={styles.summaryLabel}>NOMOR PESANAN</span>
              <div className={styles.copyRow}>
                <strong className={styles.summaryValueTitle}>
                  {orderDetails.bookingNumber}
                </strong>
                <button
                  type="button"
                  className={styles.copyBtnInline}
                  onClick={() => handleCopy(orderDetails.bookingNumber)}
                >
                  <Copy size={14} />{' '}
                  {copiedText === orderDetails.bookingNumber
                    ? 'Tersalin'
                    : 'Salin'}
                </button>
              </div>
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
          <div className={styles.metaItem}>
            <div className={styles.labelHint}>Metode Pembayaran</div>
            <div className={styles.metaTitleRow}>
              <Landmark size={16} className={styles.metaIcon} />{' '}
              {orderDetails.paymentMethod}
            </div>
            <span className={styles.statusText}>
              Status: Terverifikasi / Lunas
            </span>
          </div>

          <div className={styles.metaItem}>
            <div className={styles.labelHint}>Metode Pengiriman</div>
            <div className={styles.metaTitleRow}>
              <Truck size={17} className={styles.metaIcon} />{' '}
              {orderDetails.shippingMethod}
            </div>
          </div>
        </div>

        <div className={styles.addressSection}>
          <div className={styles.labelHint}>Alamat Pengiriman</div>
          <div className={styles.addressName}>{orderDetails.recipientName}</div>
          <div className={styles.addressPhone}>
            No Telp / Whatsapp ({orderDetails.recipientPhone})
          </div>
          <p className={styles.addressFull}>{orderDetails.shippingAddress}</p>
        </div>

        <div className={styles.notesSection}>
          <div className={styles.labelHint}>Catatan:</div>
          <p className={styles.addressFull}>{orderDetails.notes}</p>
        </div>

        {/* Section Bukti Pembayaran */}
        {paymentProof && (
          <div className={styles.proofSection}>
            <span className={styles.labelHint}>Bukti Pembayaran</span>
            <div className={styles.fileCard}>
              <div className={styles.fileCardLeft}>
                <div className={styles.extensionBadge}>
                  {paymentProof.name.split('.').pop().toUpperCase()}
                </div>
                <div className={styles.fileDetails}>
                  <span className={styles.fileName}>{paymentProof.name}</span>
                  <span className={styles.fileSize}>
                    {(paymentProof.size / 1024).toFixed(2)} KB
                  </span>
                </div>
              </div>
              <div className={styles.fileActions}>
                <button
                  type="button"
                  className={styles.iconBtn}
                  title="Download"
                >
                  <Download size={16} />
                </button>
              </div>
            </div>
          </div>
        )}

        {!isCanceling ? (
          <div className={styles.submittedInfoCard}>
            <div className={styles.submittedInfoIconBox}>
              <Megaphone size={18} />
            </div>
            <div className={styles.submittedInfoText}>
              <h4>Informasi</h4>
              <p>
                {bookingStatus === 'approved'
                  ? 'Pesanan telah disetujui admin, cek pesanan segera.'
                  : ' Pembayaran berhasil, pesanan sedang menunggu persetujuan dan segera diproses.'}
              </p>
            </div>
          </div>
        ) : (
          <div className={styles.cancelFormBox}>
            <span className={styles.cancelTitle}>
              Alasan Pembatalan Pesanan:
            </span>
            <Textarea
              placeholder="Tuliskan alasan pembatalan pesanan Anda..."
              value={cancelReason}
              onChange={(e) => {
                setCancelReason(e.target.value);

                if (e.target.value.trim()) {
                  setCancelError('');
                }
              }}
              className={styles.inputWrapper}
              error={cancelError}
            />
          </div>
        )}

        <div className={styles.actionRow}>
          {(isAdmin || isDirektur) && (
            <Button
              variant="outlineYellowDarkText"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft size={16} /> Kembali
            </Button>
          )}

          {isAdmin && bookingStatus === 'pending' ? (
            <div className={styles.adminActionGroup}>
              <Button variant="red" onClick={onRejectOrder}>
                Tolak Pesanan <Send size={16} />
              </Button>
              <Button variant="yellowDarkText" onClick={onApproveOrder}>
                Setujui Pesanan <CircleCheck size={16} />
              </Button>
            </div>
          ) : isAdmin && bookingStatus === 'approved' ? (
            <Badge variant="successBorderless" size="large" icon={CheckCircle2}>
              Pesanan Disetujui
            </Badge>
          ) : isDirektur && bookingStatus === 'approved' ? (
            <Badge variant="successBorderless" size="large" icon={CheckCircle2}>
              Pesanan Disetujui Admin RTPU
            </Badge>
          ) : isDirektur && bookingStatus === 'pending' ? (
            <Badge
              variant="muted"
              size="large"
              hint="Anda tidak dapat menyetujui pesanan ini"
              icon={CheckCircle2}
            >
              Menunggu Persetujuan Admin RTPU
            </Badge>
          ) : !isAdmin && !isDirektur && bookingStatus === 'cancelled' ? (
            <Button
              variant="outlineYellowDarkText"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft size={16} /> Kembali
            </Button>
          ) : !isAdmin && !isDirektur && !isCanceling ? (
            <>
              <Button
                variant="yellowDarkText"
                onClick={() => setIsCanceling(true)}
              >
                Batalkan Pesanan <XCircle size={16} />
              </Button>
              <Button variant="yellowDarkText" onClick={onCheckOrder}>
                Cek Pesanan <CircleCheck size={16} />
              </Button>
            </>
          ) : (
            !isAdmin &&
            !isDirektur && (
              <>
                <Button
                  variant="outlineYellowDarkText"
                  className={styles.btnCancel}
                  onClick={() => setIsCanceling(false)}
                >
                  <ArrowLeft size={16} /> Kembali
                </Button>
                <Button
                  variant="yellowDarkText"
                  className={styles.btnCheck}
                  onClick={handleConfirmCancel}
                >
                  Konfirmasi Pembatalan <CircleCheck size={16} />
                </Button>
              </>
            )
          )}
        </div>
      </Card>
    </div>
  );
}
