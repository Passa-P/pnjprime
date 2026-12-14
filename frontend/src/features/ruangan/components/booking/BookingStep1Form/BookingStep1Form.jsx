import { useMemo } from 'react';
import { ChevronRight } from 'lucide-react';

import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Button from '@/components/ui/Button/Button';
import Card from '@/components/ui/Card/Card';

import useForm from '@/hooks/useForm';
import { validateRequired } from '@/utils/validators';
import { durasiOptions, JAM_BUKA, JAM_TUTUP } from '@/constants/durasiSewa';

import styles from './BookingStep1Form.module.css';

const pad = (n) => String(n).padStart(2, '0');
const jamBuka = parseInt(JAM_BUKA, 10); // 7
const jamTutup = parseInt(JAM_TUTUP, 10); // 17

export default function BookingStep1Form({
  ruangan,
  pemesan = {},
  formData,
  onNext,
}) {
  const durasi =
    durasiOptions.find((d) => d.value === ruangan.durasiSewa) ||
    durasiOptions[durasiOptions.length - 1];
  const isFullDay = durasi.value === 'full_day';

  // Jam mulai yang valid: dari jam buka sampai (jam tutup - durasi)
  const startTimeOptions = useMemo(() => {
    if (isFullDay) return [];
    const options = [];
    for (let h = jamBuka; h + durasi.jam <= jamTutup; h += 1) {
      options.push({
        value: `${pad(h)}:00`,
        label: `${pad(h)}:00 - ${pad(h + durasi.jam)}:00`,
      });
    }
    return options;
  }, [isFullDay, durasi.jam]);

  const capacity = Number(ruangan.capacity) || 0;

  const validators = useMemo(() => {
    const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD (waktu lokal)

    return {
      fullName: (data) => validateRequired(data.fullName, 'Nama pemesan'),
      email: (data) => validateRequired(data.email, 'Email pemesan'),
      bookingDate: (data) => {
        const required = validateRequired(data.bookingDate, 'Tanggal booking');
        if (required) return required;
        if (data.bookingDate < today) {
          return 'Tanggal booking tidak boleh di masa lalu';
        }
        if (ruangan.availabilityData?.[data.bookingDate]) {
          return 'Tanggal ini sudah dipesan. Silakan pilih tanggal lain.';
        }
        return '';
      },
      startTime: (data) =>
        isFullDay ? '' : validateRequired(data.startTime, 'Jam mulai'),
      estimasiSelesai: (data) => {
        if (!isFullDay || !data.estimasiDatang || !data.estimasiSelesai) return '';
        if (data.estimasiDatang < JAM_BUKA || data.estimasiSelesai > JAM_TUTUP) {
          return `Estimasi harus di antara ${JAM_BUKA} dan ${JAM_TUTUP}`;
        }
        return data.estimasiSelesai <= data.estimasiDatang
          ? 'Estimasi selesai harus setelah estimasi datang'
          : '';
      },
      purpose: (data) => validateRequired(data.purpose, 'Tujuan pemesanan'),
      participants: (data) => {
        const required = validateRequired(data.participants, 'Jumlah peserta');
        if (required) return required;

        const n = Number(data.participants);
        if (!Number.isInteger(n) || n < 1) return 'Jumlah peserta minimal 1';
        if (capacity && n > capacity) {
          return `Melebihi kapasitas ruangan (${capacity} orang)`;
        }
        return '';
      },
    };
  }, [isFullDay, capacity, ruangan.availabilityData]);

  const initialValues = {
    // Nama & email selalu dari akun yang login
    fullName: pemesan.nama || formData.fullName || '',
    email: pemesan.email || formData.email || '',
    bookingDate: formData.bookingDate || '',
    startTime: formData.startTime || '',
    estimasiDatang: formData.estimasiDatang || '',
    estimasiSelesai: formData.estimasiSelesai || '',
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

    const startTime = isFullDay ? JAM_BUKA : values.startTime;
    const endTime = isFullDay
      ? JAM_TUTUP
      : `${pad(parseInt(startTime, 10) + durasi.jam)}:00`;

    onNext({
      ...values,
      fullName: initialValues.fullName,
      email: initialValues.email,
      startTime,
      endTime,
      // kompatibilitas dengan step berikutnya yang membaca field lama
      checkInTime: startTime,
      checkOutTime: endTime,
      session: durasi.value,
      estimasiDatang: isFullDay ? values.estimasiDatang : '',
      estimasiSelesai: isFullDay ? values.estimasiSelesai : '',
    });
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
            {[
              ruangan.type,
              ruangan.location,
              capacity ? `Kapasitas ${capacity} orang` : null,
              durasi.label,
            ]
              .filter(Boolean)
              .join(' · ')}
          </span>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className={styles.inputsGrid}>
            <div className={styles.fullRow}>
              <Input
                label="Nama Pemesan"
                name="fullName"
                value={values.fullName}
                onChange={() => {}}
                error={errors.fullName}
                disabled
              />
            </div>

            <div className={styles.fullRow}>
              <Input
                type="email"
                label="Email Pemesan"
                name="email"
                value={values.email}
                onChange={() => {}}
                error={errors.email}
                disabled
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

            {isFullDay ? (
              <>
                <div className={styles.fullRow}>
                  <Input
                    type="time"
                    label="Estimasi Waktu Check-in"
                    name="estimasiDatang"
                    min={JAM_BUKA}
                    max={JAM_TUTUP}
                    value={values.estimasiDatang}
                    onChange={(e) => handleChange('estimasiDatang', e.target.value)}
                  />
                </div>
                <div className={styles.fullRow}>
                  <Input
                    type="time"
                    label="Estimasi Waktu Check-out"
                    name="estimasiSelesai"
                    min={JAM_BUKA}
                    max={JAM_TUTUP}
                    value={values.estimasiSelesai}
                    onChange={(e) => handleChange('estimasiSelesai', e.target.value)}
                    onBlur={() => handleBlur('estimasiSelesai')}
                    error={errors.estimasiSelesai}
                  />
                </div>
              </>
            ) : (
              <div className={styles.fullRow}>
                <Dropdown
                  label={`Jam Mulai (paket ${durasi.label})`}
                  required
                  options={startTimeOptions}
                  value={values.startTime}
                  placeholder="Pilih jam sewa"
                  onChange={(value) => handleChange('startTime', value)}
                  onBlur={() => handleBlur('startTime')}
                  error={errors.startTime}
                />
              </div>
            )}

            <Input
              label="Sesi"
              name="session"
              value={durasi.label}
              disabled
              readOnly
            />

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
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                label={`Jumlah Peserta${capacity ? ` (maks. ${capacity})` : ''}`}
                name="participants"
                placeholder="Contoh: 10"
                value={values.participants}
                onChange={(e) => handleChange('participants', e.target.value.replace(/\D/g, ''))}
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