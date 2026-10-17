import { useState } from 'react';
import { Landmark, Clock, Copy, CheckCircle2, ArrowLeft } from 'lucide-react';
import FileDropzone from '@/components/ui/FileDropzone/FileDropzone';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import styles from './OrderStep2Payment.module.css';

export default function OrderStep2Payment({
  vaDetails = {
    bankName: 'Nomor Rekening Mandiri',
    confirmTime: 'Konfirmasi Pesanan Dalam 24 jam',
    totalBill: 'Rp 550.000',
    deadline: '23:59:00',
    vaNumber: '8800 1223 7766 9890',
    orderId: 'BRG-2026-0081',
    paymentMethod: 'Tranfer Bank Mandiri',
    shippingMethod: 'Reguler JNE',
  },
  paymentProof,
  onUploadProof,
  onBack,
  onNext,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyVa = () => {
    navigator.clipboard.writeText(vaDetails.vaNumber);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <Card variant="default" className={styles.mainCard}>
      {/* Header VA Info */}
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
          <span>Menunggu Pembayaran</span>
        </div>
      </div>

      {/* Box Total Tagihan & Timer */}
      <div className={styles.billGrid}>
        <div className={styles.billCard}>
          <div className={styles.billMetaLabel}>Total Tagihan</div>
          <div className={styles.billAmount}>{vaDetails.totalBill}</div>
        </div>
        <div className={styles.statusCard}>
          <div className={styles.billMetaLabel}>Status Pembayaran</div>
          <div className={styles.timerCount}>{vaDetails.deadline}</div>
        </div>
      </div>

      {/* Box Nomor VA */}
      <div className={styles.vaNumberSection}>
        <label className={styles.sectionLabel}>Nomer Rekening</label>
        <div className={styles.vaInputWrapper}>
          <span className={styles.vaNumberText}>{vaDetails.vaNumber}</span>
          <Button
            variant="yellowDarkText"
            className={styles.copyBtn}
            onClick={handleCopyVa}
          >
            <Copy size={14} />
            {copied ? 'Tersalin' : 'Salin'}
          </Button>
        </div>
      </div>

      {/* Instruksi Singkat */}
      <div className={styles.instructionBox}>
        <span className={styles.sectionTitle}>Instruksi Singkat</span>
        <p className={styles.instructionText}>
          Transfer melalui ATM, m-Banking, E-Wallet menggunakan Nomor Rekening
          di atas. Simpan bukti transaksi Anda.
        </p>
      </div>

      {/* Upload Bukti Pembayaran */}
      <div className={styles.uploadSection}>
        <label className={styles.sectionTitle}>Upload Bukti Pembayaran</label>

        <FileDropzone file={paymentProof} onFileChange={onUploadProof} />
      </div>

      {/* Mini Summary Box */}
      <div className={styles.miniSummaryGrid}>
        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>No Pesanan</span>
          <span className={styles.summaryValue}>{vaDetails.orderId}</span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>Metode Pembayaran</span>
          <span className={styles.summaryValue}>{vaDetails.paymentMethod}</span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>Metode Pengiriman</span>
          <span className={styles.summaryValue}>
            {vaDetails.shippingMethod}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className={styles.actionRow}>
        <Button
          variant="outlineYellowDarkText"
          className={styles.backBtn}
          onClick={onBack}
        >
          <ArrowLeft size={16} /> Kembali
        </Button>
        <Button
          variant="yellowDarkText"
          className={styles.confirmBtn}
          onClick={onNext}
          disabled={!paymentProof}
        >
          Konfirmasi Pesanan <CheckCircle2 size={16} />
        </Button>
      </div>
    </Card>
  );
}
