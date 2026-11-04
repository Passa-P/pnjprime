import { ChevronRight } from 'lucide-react';

import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Button from '@/components/ui/Button/Button';
import Card from '@/components/ui/Card/Card';

import useForm from '@/hooks/useForm';
import { validateRequired, validateEmail } from '@/utils/validators';

import styles from './BookingStep1Form.module.css';

const sessionOptions = [
  { value: 'morning', label: 'Sesi Pagi (07:00 - 12:00)' },
  { value: 'afternoon', label: 'Sesi Siang (13:00 - 17:00)' },
  { value: 'full_day', label: 'Full Day (07:00 - 17:00)' },
];

const validators = {
  fullName: (data) => validateRequired(data.fullName, 'Nama pemesan'),
  email: (data) => validateEmail(data.email),
  bookingDate: (data) => validateRequired(data.bookingDate, 'Tanggal booking'),
  checkInTime: (data) => validateRequired(data.checkInTime, 'Waktu check-in'),
  checkOutTime: (data) =>
    validateRequired(data.checkOutTime, 'Waktu check-out'),
  session: (data) => validateRequired(data.session, 'Sesi booking'),
  purpose: (data) => validateRequired(data.purpose, 'Tujuan pemesanan'),
  participants: (data) => validateRequired(data.participants, 'Jumlah peserta'),
};

export default function BookingStep1Form({ ruangan, formData, onNext }) {
  const initialValues = {
    fullName: formData.fullName || '',
    email: formData.email || '',
    bookingDate: formData.bookingDate || '',
    checkInTime: formData.checkInTime || '',
    checkOutTime: formData.checkOutTime || '',
    session: formData.session || '',
    purpose: formData.purpose || '',
    participants: formData.participants || '',
    marketingCode: formData.marketingCode || '',
    additionalRequests: formData.additionalRequests || '',
  };

  const {
    formData: values,
    errors,
    handleChange,
    handleBlur,
    validate,
  } = useForm(initialValues, validators);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) return;

    onNext(values);
  };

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

        <form onSubmit={handleSubmit} noValidate>
          <div className={styles.inputsGrid}>
            <div className={styles.fullRow}>
              <Input
                label="Nama Pemesan"
                name="fullName"
                placeholder="Masukkan nama"
                value={values.fullName}
                onChange={(e) =>
                  handleChange(
                    'fullName',
                    e.target.value.replace(/[^\p{L}\s]/gu, '')
                  )
                }
                onBlur={() => handleBlur('fullName')}
                error={errors.fullName}
                required
              />
            </div>

            <div className={styles.fullRow}>
              <Input
                type="email"
                label="Email Pemesan"
                name="email"
                placeholder="Masukkan email"
                value={values.email}
                onChange={(e) => handleChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                error={errors.email}
                required
              />
            </div>

            <div className={styles.fullRow}>
              <Input
                type="date"
                label="Tanggal Mulai Booking"
                name="bookingDate"
                value={values.bookingDate}
                onChange={(e) => handleChange('bookingDate', e.target.value)}
                onBlur={() => handleBlur('bookingDate')}
                error={errors.bookingDate}
                required
              />
            </div>

            <div className={styles.fullRow}>
              <Input
                type="time"
                label="Waktu Check-in"
                name="checkInTime"
                value={values.checkInTime}
                onChange={(e) => handleChange('checkInTime', e.target.value)}
                onBlur={() => handleBlur('checkInTime')}
                error={errors.checkInTime}
                required
              />
            </div>

            <div className={styles.fullRow}>
              <Input
                type="time"
                label="Waktu Check-out"
                name="checkOutTime"
                value={values.checkOutTime}
                onChange={(e) => handleChange('checkOutTime', e.target.value)}
                onBlur={() => handleBlur('checkOutTime')}
                error={errors.checkOutTime}
                required
              />
            </div>

            <div className={styles.fullRow}>
              <Dropdown
                label="Pilih Sesi"
                required
                options={sessionOptions}
                value={values.session}
                placeholder="Pilih Sesi"
                onChange={(value) => handleChange('session', value)}
                onBlur={() => handleBlur('session')}
                error={errors.session}
              />
            </div>

            <div className={styles.fullRow}>
              <Textarea
                label="Tujuan Pemesanan"
                name="purpose"
                placeholder="Jelaskan tujuan pemesanan ruangan"
                value={values.purpose}
                onChange={(e) => handleChange('purpose', e.target.value)}
                onBlur={() => handleBlur('purpose')}
                error={errors.purpose}
                required
              />
            </div>

            <div className={styles.fullRow}>
              <Input
                type="number"
                label="Jumlah Peserta"
                name="participants"
                placeholder="10"
                value={values.participants}
                onChange={(e) => handleChange('participants', e.target.value)}
                onBlur={() => handleBlur('participants')}
                error={errors.participants}
                required
              />
            </div>

            <div className={styles.fullRow}>
              <Input
                label="Kode Marketing (Opsional)"
                name="marketingCode"
                placeholder="Masukkan kode marketing jika ada"
                value={values.marketingCode}
                onChange={(e) => handleChange('marketingCode', e.target.value)}
                onBlur={() => handleBlur('marketingCode')}
              />
            </div>

            <div className={styles.fullRow}>
              <Textarea
                label="Permintaan Tambahan"
                name="additionalRequests"
                placeholder="Ketik permintaan tambahan jika ada"
                value={values.additionalRequests}
                onChange={(e) =>
                  handleChange('additionalRequests', e.target.value)
                }
                onBlur={() => handleBlur('additionalRequests')}
              />
            </div>
          </div>

          <div className={styles.actionRow}>
            <Button
              variant="yellowDarkText"
              className={styles.nextBtn}
              type="submit"
            >
              Lanjut ke Verifikasi Dokumen <ChevronRight size={18} />
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
