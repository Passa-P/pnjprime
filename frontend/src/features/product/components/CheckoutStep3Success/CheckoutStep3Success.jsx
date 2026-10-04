import { useState } from 'react';
import {
  BadgeCheck,
  Landmark,
  Truck,
  Info,
  XCircle,
  CircleCheck,
  ArrowLeft,
} from 'lucide-react';
import { FaCircleCheck } from 'react-icons/fa6';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Textarea from '@/components/ui/Textarea/Textarea';
import styles from './CheckoutStep3Success.module.css';

export default function CheckoutStep3Success({
  orderDetails = {
    orderId: 'BRG-2026-0081',
    orderDate: '20 Sep 2026',
    paymentMethod: 'Transfer Bank Mandiri',
    shippingMethod: 'Reguler - JNE (Estimasi 2-3 hari)',
    shippingEstDate: 'Tiba 23 - 24 Sep 2026',
    recipientName: 'Putrangr',
    recipientPhone: '0821-1123-9989',
    shippingAddress:
      'Jl. Merdeka No. 45, RT 03 / RW 05, Kel. Menteng, Kec. Menteng, Kota Jakarta Pusat, DKI Jakarta, 10310',
    notes: '-',
  },
  onCheckOrder,
  onCancelOrder,
  // onReorder,
}) {
  const [isCanceling, setIsCanceling] = useState(false);
  const [cancelReason, setCancelReason] = useState('');

  return (
    <div className={styles.stepContainer}>
      <Card variant="softGradient" className={styles.heroCard}>
        <div className={styles.successIconWrapper}>
          <FaCircleCheck size={32} />
        </div>
        <h2 className={styles.heroTitle}>Pesanan Berhasil Dibuat!</h2>
        <p className={styles.heroSubtitle}>
          Terima kasih atas pesanan Anda. Pembayaran telah dikonfirmasi dan
          pesanan sedang diproses.
        </p>
        <div className={styles.badgeLunas}>
          <BadgeCheck size={14} /> Pembayaran Lunas (Transfer Bank Mandiri)
        </div>
      </Card>

      <Card variant="default" className={styles.detailCard}>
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

        <div className={styles.twoColGrid}>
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
            <span className={styles.labelHint}>
              {orderDetails.shippingEstDate}
            </span>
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

        {!isCanceling ? (
          <div className={styles.infoBanner}>
            <Info size={18} />
            <span className={styles.infoBannerText}>
              <strong>Informasi:</strong> Pembayaran berhasil, pesanan sedang
              menunggu persetujuan dan segera diproses.
            </span>
          </div>
        ) : (
          <div className={styles.cancelFormBox}>
            <span className={styles.cancelTitle}>
              Alasan Pembatalan Pesanan:
            </span>
            <Textarea
              placeholder="Tuliskan alasan pembatalan pesanan Anda..."
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              className={styles.inputWrapper}
            />
          </div>
        )}

        <div className={styles.actionRow}>
          {!isCanceling ? (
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
                onClick={onCancelOrder}
              >
                Konfirmasi Pembatalan <CircleCheck size={16} />
              </Button>
            </>
          )}
        </div>
      </Card>
    </div>
  );
}
