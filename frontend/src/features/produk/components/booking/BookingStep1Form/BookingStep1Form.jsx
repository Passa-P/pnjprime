import { useEffect, useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';

import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import Button from '@/components/ui/Button/Button';
import Card from '@/components/ui/Card/Card';

import useForm from '@/hooks/useForm';
import { validateRequired, validateEmail } from '@/utils/validators';

// 👇 IMPORT API UNTUK AUTO-FILL
import { getMeApi } from '@/features/auth/services/authService'; 

import styles from './BookingStep1Form.module.css';


export default function BookingStep1Form({ produk, formData, onNext }) {
  
  const [fetchingUser, setFetchingUser] = useState(true);

  const initialValues = {
    fullName: formData.fullName || '',
    email: formData.email || '',
    bookingDate: formData.bookingDate || '',
    bookingTime: formData.bookingTime || '',
    returnTime: formData.returnTime || '',
    purpose: formData.purpose || '',
    marketingCode: formData.marketingCode || '',
    additionalRequests: formData.additionalRequests || '',
  };

  const availabilityData = produk.availabilityData;

  const validators = useMemo(
    () => ({
      fullName: (data) => validateRequired(data.fullName, 'Nama pemesan'),
      email: (data) => validateEmail(data.email),
      bookingDate: (data) => {
        const required = validateRequired(data.bookingDate, 'Tanggal mulai booking');
        if (required) return required;

        const today = new Date().toLocaleDateString('en-CA');
        if (data.bookingDate < today) {
          return 'Tanggal booking tidak boleh di masa lalu';
        }
        if (availabilityData?.[data.bookingDate]) {
          return 'Tanggal ini sudah penuh dipesan. Silakan pilih tanggal lain.';
        }
        return '';
      },
      bookingTime: (data) => validateRequired(data.bookingTime, 'Waktu booking'),
      returnTime: (data) => {
        const required = validateRequired(data.returnTime, 'Waktu pengembalian barang');
        if (required) return required;

        if (data.bookingTime && data.returnTime <= data.bookingTime) {
          return 'Waktu pengembalian harus setelah waktu booking';
        }
        return '';
      },
      purpose: (data) => validateRequired(data.purpose, 'Tujuan pemesanan'),
    }),
    [availabilityData]
  );

  const {
    formData: values,
    setFormData, 
    errors,
    handleChange,
    handleBlur,
    validate,
  } = useForm(initialValues, validators);

  // 👇 FUNGSI AUTO-FILL DARI API
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await getMeApi();
        const user = response?.data?.user || response?.user || response;

        if (user) {
          setFormData((prev) => ({
            ...prev,
            // Isi otomatis hanya kalau sebelumnya kosong
            fullName: prev.fullName || user.nama_user || user.name || '',
            email: prev.email || user.email || '',
          }));
        }
      } catch (error) {
        console.error("Gagal mengambil data user:", error);
      } finally {
        setFetchingUser(false);
      }
    };

    fetchUserProfile();
  }, [setFormData]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    onNext(values);
  };

  // Cek apakah data diambil dari profil (read-only)
  const isProfileData = Boolean(values.fullName && values.email);

  return (
    <div className={styles.stepContainer}>
      <Card variant="noBorder" className={styles.formCard}>
        <div className={styles.formHeader}>
          <h2>Detail Booking</h2>
          <p>Pilih tanggal, sesi, dan informasi pemesanan Anda</p>
        </div>

        <div className={styles.produkInfoBanner}>
          <span className={styles.produkName}>{produk.name}</span>
          <span className={styles.produkSubtext}>{produk.type}</span>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className={styles.inputsGrid}>
            <div className={styles.fullRow}>
              <Input
                label="Nama Pemesan"
                name="fullName"
                placeholder={fetchingUser ? "Memuat nama..." : "Masukkan nama"}
                value={values.fullName}
                onChange={(e) => handleChange('fullName', e.target.value.replace(/[^\p{L}\s]/gu, ''))}
                onBlur={() => handleBlur('fullName')}
                error={errors.fullName}
                required
                disabled={isProfileData} // 👈 Disable kalau udah keisi otomatis
              />
            </div>

            <div className={styles.fullRow}>
              <Input
                type="email"
                label="Email Pemesan"
                name="email"
                placeholder={fetchingUser ? "Memuat email..." : "Masukkan email"}
                value={values.email}
                onChange={(e) => handleChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                error={errors.email}
                required
                disabled={isProfileData} // 👈 Disable kalau udah keisi otomatis
              />
            </div>

            <div className={styles.fullRow}>
              <Input
                type="date"
                label="Tanggal Mulai Booking"
                name="bookingDate"
                min={new Date().toLocaleDateString('en-CA')}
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
                label="Waktu Booking"
                name="bookingTime"
                value={values.bookingTime}
                onChange={(e) => handleChange('bookingTime', e.target.value)}
                onBlur={() => {
                  handleBlur('bookingTime');
                  if (values.returnTime) handleBlur('returnTime');
                }}
                error={errors.bookingTime}
                required
              />
            </div>

            <div className={styles.fullRow}>
              <Input
                type="time"
                label="Waktu Pengembalian Barang"
                name="returnTime"
                value={values.returnTime}
                onChange={(e) => handleChange('returnTime', e.target.value)}
                onBlur={() => handleBlur('returnTime')}
                error={errors.returnTime}
                required
              />
            </div>

            <div className={styles.fullRow}>
              <Textarea
                label="Tujuan Pemesanan"
                name="purpose"
                placeholder="Jelaskan tujuan pemesanan produk"
                value={values.purpose}
                onChange={(e) => handleChange('purpose', e.target.value)}
                onBlur={() => handleBlur('purpose')}
                error={errors.purpose}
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
                onChange={(e) => handleChange('additionalRequests', e.target.value)}
                onBlur={() => handleBlur('additionalRequests')}
              />
            </div>
          </div>

          <div className={styles.actionRow}>
            <Button
              variant="yellowDarkText"
              className={styles.nextBtn}
              type="submit"
              disabled={fetchingUser} // 👈 Biar gak bisa klik pas loading
            >
              {fetchingUser ? 'Memuat data...' : 'Lanjut ke Verifikasi Dokumen'} 
              {!fetchingUser && <ChevronRight size={18} />}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}