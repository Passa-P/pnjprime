import { ChevronRight } from 'lucide-react';

import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import Button from '@/components/ui/Button/Button';
import Card from '@/components/ui/Card/Card';

import styles from './BookingStep1Form.module.css';

export default function BookingStep1Form({ product, formData, onChange, onNext }) {
  return (
    <div className={styles.stepContainer}>
      <Card variant="default" className={styles.formCard}>
        <div className={styles.formHeader}>
          <h2>Detail Booking</h2>
          <p>Pilih tanggal, sesi, dan informasi pemesanan Anda</p>
        </div>

        <div className={styles.productInfoBanner}>
          <span className={styles.productName}>{product.name}</span>
          <span className={styles.productSubtext}>{product.type}</span>
        </div>

        {/* Inputs Grid */}
        <div className={styles.inputsGrid}>
          <div className={styles.fullRow}>
            <Input
              label={
                <>
                  Nama Pemesan <span className={styles.required}>*</span>
                </>
              }
              placeholder="Masukan nama"
              value={formData.fullName || ''}
              onChange={(e) => onChange('fullName', e.target.value)}
            />
          </div>

          <div className={styles.fullRow}>
            <Input
              type="email"
              label={
                <>
                  Email Pemesan <span className={styles.required}>*</span>
                </>
              }
              placeholder="Masukan Email"
              value={formData.email || ''}
              onChange={(e) => onChange('email', e.target.value)}
            />
          </div>

          <div className={styles.fullRow}>
            <Input
              type="date"
              label={
                <>
                  Tanggal Mulai Booking{' '}
                  <span className={styles.required}>*</span>
                </>
              }
              value={formData.bookingDate || ''}
              onChange={(e) => onChange('bookingDate', e.target.value)}
            />
          </div>

          <div className={styles.fullRow}>
            <Input
              type="time"
              label={
                <>
                  Waktu Booking <span className={styles.required}>*</span>
                </>
              }
              value={formData.bookingTime || ''}
              onChange={(e) => onChange('bookingTime', e.target.value)}
            />
          </div>

          <div className={styles.fullRow}>
            <Input
              type="time"
              label={
                <>
                  Waktu Pengembalian Barang{' '}
                  <span className={styles.required}>*</span>
                </>
              }
              value={formData.returnTime || ''}
              onChange={(e) => onChange('returnTime', e.target.value)}
            />
          </div>

          <div className={styles.fullRow}>
            <Textarea
              label={
                <>
                  Tujuan Pemesanan <span className={styles.required}>*</span>
                </>
              }
              placeholder="Jelaskan tujuan pemesanan ruangan"
              value={formData.purpose || ''}
              onChange={(e) => onChange('purpose', e.target.value)}
            />
          </div>

          <div className={styles.fullRow}>
            <Input
              label="Kode Marketing (Opsional)"
              placeholder="Masukkan kode marketing jika ada"
              value={formData.marketingCode || ''}
              onChange={(e) => onChange('marketingCode', e.target.value)}
            />
          </div>

          <div className={styles.fullRow}>
            <Textarea
              label="Permintaan Tambahan"
              placeholder="Ketik permintaan tambahan jika ada"
              value={formData.additionalRequests || ''}
              onChange={(e) => onChange('additionalRequests', e.target.value)}
            />
          </div>
        </div>

        {/* CTA */}
        <div className={styles.actionRow}>
          <Button
            variant="yellowDarkText"
            className={styles.nextBtn}
            onClick={onNext}
          >
            Lanjut ke Verifikasi Dokumen <ChevronRight size={18} />
          </Button>
        </div>
      </Card>
    </div>
  );
}
