import { ChevronRight } from 'lucide-react';

import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Button from '@/components/ui/Button/Button';
import Card from '@/components/ui/Card/Card';

import styles from './BookingStep1Form.module.css';

const sessionOptions = [
  { value: 'morning', label: 'Sesi Pagi (07:00 - 12:00)' },
  { value: 'afternoon', label: 'Sesi Siang (13:00 - 17:00)' },
  { value: 'full_day', label: 'Full Day (07:00 - 17:00)' },
];

export default function BookingStep1Form({ ruangan, formData, onChange, onNext }) {
  return (
    <div className={styles.stepContainer}>
      <Card variant="noBorder" className={styles.formCard}>
        <div className={styles.formHeader}>
          <h2>Detail Booking</h2>
          <p>Pilih tanggal, sesi, dan informasi pemesanan Anda</p>
        </div>

        <div className={styles.ruanganInfoBanner}>
          <span className={styles.ruanganName}>{ruangan.name}</span>
          <span className={styles.ruanganSubtext}>
            {ruangan.type} · Kapasitas {ruangan.capacity}
          </span>
        </div>

        {/* Inputs Grid */}
        <div className={styles.inputsGrid}>
          <div className={styles.fullRow}>
            <Input
              label="Nama Pemesan"
              required={true}
              placeholder="Masukan nama"
              value={formData.fullName || ''}
              onChange={(e) => onChange('fullName', e.target.value)}
            />
          </div>

          <div className={styles.fullRow}>
            <Input
              type="email"
              label="Email Pemesan"
              required={true}
              placeholder="Masukan Email"
              value={formData.email || ''}
              onChange={(e) => onChange('email', e.target.value)}
            />
          </div>

          <div className={styles.fullRow}>
            <Input
              type="date"
              label="Tanggal Mulai Booking"
              required={true}
              value={formData.bookingDate || ''}
              onChange={(e) => onChange('bookingDate', e.target.value)}
            />
          </div>

          <div className={styles.fullRow}>
            <Input
              type="time"
              label="Waktu Check-in"
              required={true}
              value={formData.checkInTime || ''}
              onChange={(e) => onChange('checkInTime', e.target.value)}
            />
          </div>

          <div className={styles.fullRow}>
            <Input
              type="time"
              label="Waktu Check-out"
              required={true}
              value={formData.checkOutTime || ''}
              onChange={(e) => onChange('checkOutTime', e.target.value)}
            />
          </div>

          <div className={styles.fullRow}>
            <Dropdown
              label="Pilih Sesi"
              required={true}
              options={sessionOptions}
              value={formData.session || ''}
              placeholder="Pilih Sesi"
              onChange={(value) => onChange('session', value)}
            />
          </div>

          <div className={styles.fullRow}>
            <Textarea
              label="Tujuan Pemesanan"
              required={true}
              placeholder="Jelaskan tujuan pemesanan ruangan"
              value={formData.purpose || ''}
              onChange={(e) => onChange('purpose', e.target.value)}
            />
          </div>

          <div className={styles.fullRow}>
            <Input
              type="number"
              label="Jumlah Peserta"
              required={true}
              placeholder="10"
              value={formData.participants || ''}
              onChange={(e) => onChange('participants', e.target.value)}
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
