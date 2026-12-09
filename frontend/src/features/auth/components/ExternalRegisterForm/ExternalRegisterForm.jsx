import { useState } from 'react';
import { Check } from 'lucide-react';
import Input from '@/components/ui/Input/Input';

import styles from './ExternalRegisterForm.module.css';
import Textarea from '@/components/ui/Textarea/Textarea';
import FileUpload from '@/components/ui/FileUpload/FileUpload';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Alert from '@/components/ui/Alert/Alert';
import useForm from '@/hooks/useForm';
import {
  validateRequired,
  validateEmail,
  validatePhone,
  validatePassword,
  validatePasswordConfirmation,
  validateKtpNumber,
  validateNpwpNumber,
  formatNpwp16,
  validateNpwp16Required,
  validateImageFile,
} from '@/utils/validators';

const initialValues = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  address: '',
  companyName: '',
  companyDescription: '',
  institutionName: '',
  ktpNumber: '',
  ktpFile: null,
  npwpNumber: '',
  npwpFile: null,
  institutionIdNumber: '',
  ktmFile: null,
  referralCode: '',
};

const getValidators = (accountType) => ({
  // Validasi informasi akun
  fullName: (data) => validateRequired(data.fullName, 'Nama lengkap'),
  email: (data) => validateEmail(data.email),
  phone: (data) => validatePhone(data.phone),
  password: (data) => validatePassword(data.password),
  confirmPassword: (data) =>
    validatePasswordConfirmation(data.confirmPassword, data.password),

  // Validasi profil perorangan
  ...(accountType === 'perorangan' && {
    address: (data) => validateRequired(data.address, 'Alamat lengkap'),
    ktpNumber: (data) => validateKtpNumber(data.ktpNumber),
    ktpFile: (data) => validateImageFile(data.ktpFile),
  }),

  // Validasi profil industri
  ...(accountType === 'industri' && {
    companyName: (data) =>
      validateRequired(data.companyName, 'Nama industri/perusahaan'),
    companyDescription: (data) =>
      validateRequired(data.companyDescription, 'Alamat perusahaan'),
  }),

  // Validasi profil institusi
  ...(accountType === 'institusi' && {
    institutionName: (data) =>
      validateRequired(data.institutionName, 'Nama institusi'),
    institutionIdNumber: (data) =>
      validateRequired(data.institutionIdNumber, 'Nomor kartu identitas'),
    ktmFile: (data) =>
      data.ktmFile
        ? validateImageFile(data.ktmFile)
        : 'Foto kartu identitas wajib diunggah.',
  }),

  // Validasi dokumen NPWP untuk seluruh tipe akun
  npwpNumber: (data) =>
    accountType === 'industri'
      ? validateNpwp16Required(data.npwpNumber)
      : validateNpwpNumber(data.npwpNumber),
  npwpFile: (data) => validateImageFile(data.npwpFile),
});

export default function ExternalRegisterForm({ accountType, onSubmit }) {
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { formData, errors, handleChange, handleBlur, validate } = useForm(
    initialValues,
    getValidators(accountType)
  );

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const result = await onSubmit(formData);

      if (!result.success) {
        setError(result.message);
        return;
      }
    } catch (err) {
      setError('Terjadi kesalahan. Silakan coba kembali.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className={`container ${styles.formContainer}`}
      onSubmit={handleSubmit}
      noValidate
    >
      {/* Banner Syarat Dokumen */}
      <div
        className={`${styles.animateItem} slide-down`}
        style={{ animationDelay: '0.9s' }}
      >
        <h3 className={styles.requirementsTitle}>Sebelum melanjutkan</h3>
        <p>Siapkan dokumen berikut dalam format JPG atau PNG.</p>
        <div className={styles.requirementsGrid}>
          <div className={styles.reqItem}>
            <div className={styles.yellowCheckWrapper}>
              <Check size={16} />
            </div>
            <span>
              KTP atau kartu identitas untuk akun perorangan/institusi
            </span>
          </div>
          <div className={styles.reqItem}>
            <div className={styles.yellowCheckWrapper}>
              <Check size={16} />
            </div>
            <span>Kartu NPWP untuk seluruh tipe akun</span>
          </div>
          <div className={styles.reqItem}>
            <div className={styles.yellowCheckWrapper}>
              <Check size={16} />
            </div>
            <span>Email aktif untuk verifikasi akun</span>
          </div>
        </div>
      </div>

      <hr className={styles.divider} />

      {/* Inputs Form Informasi Akun */}
      <div
        className={`${styles.formSection} ${styles.animateItem} slide-down`}
        style={{ animationDelay: '1.2s' }}
      >
        <h3>Informasi akun</h3>
        <p>Data kontak utama yang akan digunakan untuk akun Anda.</p>

        <div className={styles.inputsGrid}>
          <Input
            label={
              accountType === 'industri'
                ? 'Nama lengkap penanggung jawab'
                : 'Nama lengkap'
            }
            placeholder="Masukkan nama lengkap"
            value={formData.fullName}
            onChange={(e) =>
              handleChange(
                'fullName',
                e.target.value.replace(/[^a-zA-Z\s]/g, '')
              )
            }
            onBlur={() => handleBlur('fullName')}
            error={errors.fullName}
            disabled={isSubmitting}
            required
          />

          <Input
            label="Alamat email"
            type="email"
            placeholder="nama@contoh.com"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            error={errors.email}
            disabled={isSubmitting}
            required
          />

          <Input
            label="Nomor telepon/HP"
            placeholder="08xxxxxxxxxx"
            value={formData.phone}
            onChange={(e) =>
              handleChange(
                'phone',
                e.target.value.replace(/[^\d+]/g, '').replace(/(?!^)\+/g, '')
              )
            }
            onBlur={() => handleBlur('phone')}
            maxLength={15}
            error={errors.phone}
            disabled={isSubmitting}
            required
          />

          <div className={styles.passwordGrid}>
            <div>
              <Input
                label="Kata sandi"
                type="password"
                placeholder="Minimal 8 karakter"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                onBlur={() => handleBlur('password')}
                error={errors.password}
                hint="Gunakan huruf besar, huruf kecil, dan angka."
                disabled={isSubmitting}
                required
              />
            </div>

            <Input
              label="Konfirmasi kata sandi"
              type="password"
              placeholder="Ulangi kata sandi"
              value={formData.confirmPassword}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
              onBlur={() => handleBlur('confirmPassword')}
              error={errors.confirmPassword}
              disabled={isSubmitting}
              required
            />
          </div>
        </div>
      </div>

      <hr className={styles.divider} />

      {/* Inputs Form Detail Profil */}
      <div
        className={`${styles.formSection} ${styles.animateItem} slide-down`}
        style={{ animationDelay: '1.5s' }}
      >
        <h3>Detail profil</h3>
        <p>
          Informasi berikut disesuaikan dengan profil pendaftaran yang dipilih.
        </p>

        {accountType === 'perorangan' && (
          <div className={styles.columnInputsGrid}>
            <Textarea
              label="Alamat lengkap sesuai KTP"
              placeholder="Tuliskan alamat lengkap sesuai KTP"
              value={formData.address || ''}
              onChange={(e) => handleChange('address', e.target.value)}
              onBlur={() => handleBlur('address')}
              error={errors.address}
              disabled={isSubmitting}
              required
            />
          </div>
        )}

        {accountType === 'industri' && (
          <div className={styles.columnInputsGrid}>
            <Input
              label="Nama industri/perusahaan"
              placeholder="Contoh: PT Contoh Indonesia"
              value={formData.companyName}
              onChange={(e) => handleChange('companyName', e.target.value)}
              onBlur={() => handleBlur('companyName')}
              error={errors.companyName}
              disabled={isSubmitting}
              required
            />

            <Textarea
              label="Alamat lengkap industri/perusahaan"
              placeholder="Tuliskan alamat lengkap perusahaan"
              value={formData.companyDescription || ''}
              onChange={(e) =>
                handleChange('companyDescription', e.target.value)
              }
              onBlur={() => handleBlur('companyDescription')}
              error={errors.companyDescription}
              disabled={isSubmitting}
              required
            />
          </div>
        )}

        {accountType === 'institusi' && (
          <div className={styles.columnInputsGrid}>
            <Input
              label="Nama institusi pendidikan"
              placeholder="Contoh: Politeknik Negeri Jakarta"
              value={formData.institutionName}
              onChange={(e) => handleChange('institutionName', e.target.value)}
              onBlur={() => handleBlur('institutionName')}
              error={errors.institutionName}
              disabled={isSubmitting}
              required
            />
          </div>
        )}
      </div>

      <hr className={styles.divider} />

      {/* Inputs Form Dokumen Pendukung */}
      <div
        className={`${styles.formSection} ${styles.animateItem} slide-down`}
        style={{ animationDelay: '1.8s' }}
      >
        <h3>Dokumen pendukung</h3>
        <p>
          Dokumen digunakan untuk verifikasi dan disimpan sesuai kebijakan
          keamanan data.
        </p>

        {/* Perorangan */}
        {accountType === 'perorangan' && (
          <div className={styles.inputsGrid}>
            <Card variant="subtleGrey" className={styles.docCard}>
              <h4>Dokumen KTP</h4>
              <Input
                label="Nomor KTP"
                placeholder="16 digit nomor KTP"
                value={formData.ktpNumber || ''}
                onChange={(e) =>
                  handleChange('ktpNumber', e.target.value.replace(/\D/g, ''))
                }
                onBlur={() => handleBlur('ktpNumber')}
                error={errors.ktpNumber}
                disabled={isSubmitting}
              />
              <FileUpload
                label="Foto KTP"
                accept="image/jpeg,image/png"
                file={formData.ktpFile}
                onChange={(file) => handleChange('ktpFile', file)}
                error={errors.ktpFile}
                hint="JPG, JPEG, atau PNG · Maksimal 4 MB"
                disabled={isSubmitting}
              />
            </Card>

            <Card variant="subtleGrey" className={styles.docCard}>
              <h4>Dokumen NPWP</h4>
              <Input
                label="Nomor NPWP"
                placeholder="Masukkan nomor NPWP"
                value={formData.npwpNumber || ''}
                onChange={(e) =>
                  handleChange('npwpNumber', e.target.value.replace(/\D/g, ''))
                }
                onBlur={() => handleBlur('npwpNumber')}
                error={errors.npwpNumber}
                disabled={isSubmitting}
              />
              <FileUpload
                label="Foto NPWP"
                accept="image/jpeg,image/png"
                file={formData.npwpFile}
                onChange={(file) => handleChange('npwpFile', file)}
                error={errors.npwpFile}
                hint="JPG, JPEG, atau PNG · Maksimal 4 MB"
                disabled={isSubmitting}
              />
            </Card>
          </div>
        )}

        {/* Industri / Perusahaan */}
        {accountType === 'industri' && (
          <div className={styles.columnInputsGrid}>
            <Card variant="subtleGrey" className={styles.docCard}>
              <h4>Dokumen NPWP</h4>

              <div className={styles.companyDocumentGrid}>
                <Input
                  label="Nomor NPWP"
                  placeholder="001.234.567.8-012.345"
                  value={formData.npwpNumber || ''}
                  onChange={(e) =>
                    handleChange('npwpNumber', formatNpwp16(e.target.value))
                  }
                  onBlur={() => handleBlur('npwpNumber')}
                  error={errors.npwpNumber}
                  disabled={isSubmitting}
                />

                <div>
                  <FileUpload
                    label="Foto NPWP"
                    accept="image/jpeg,image/png"
                    file={formData.npwpFile}
                    onChange={(file) => handleChange('npwpFile', file)}
                    error={errors.npwpFile}
                    hint="JPG, JPEG, atau PNG · Maksimal 4 MB"
                    disabled={isSubmitting}
                  />
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Institusi Pendidikan */}
        {accountType === 'institusi' && (
          <div className={styles.inputsGrid}>
            <Card variant="subtleGrey" className={styles.docCard}>
              <h4>Kartu Identitas Institusi</h4>
              <Input
                label="Nomor Kartu Identitas"
                placeholder="Nomor KTM atau kartu identitas"
                value={formData.institutionIdNumber || ''}
                onChange={(e) =>
                  handleChange(
                    'institutionIdNumber',
                    e.target.value.replace(/\D/g, '')
                  )
                }
                onBlur={() => handleBlur('institutionIdNumber')}
                error={errors.institutionIdNumber}
                disabled={isSubmitting}
              />
              <FileUpload
                label="Foto kartu identitas"
                accept="image/jpeg,image/png"
                file={formData.ktmFile}
                onChange={(file) => handleChange('ktmFile', file)}
                error={errors.ktmFile}
                hint="JPG, JPEG, atau PNG · Maksimal 4 MB"
                disabled={isSubmitting}
              />
            </Card>

            <Card variant="subtleGrey" className={styles.docCard}>
              <h4>Dokumen NPWP</h4>
              <Input
                label="Nomor NPWP"
                placeholder="Masukkan nomor NPWP"
                value={formData.npwpNumber || ''}
                onChange={(e) =>
                  handleChange('npwpNumber', e.target.value.replace(/\D/g, ''))
                }
                onBlur={() => handleBlur('npwpNumber')}
                error={errors.npwpNumber}
                disabled={isSubmitting}
              />
              <FileUpload
                label="Foto NPWP"
                accept="image/jpeg,image/png"
                file={formData.npwpFile}
                onChange={(file) => handleChange('npwpFile', file)}
                error={errors.npwpFile}
                hint="JPG, JPEG, atau PNG · Maksimal 4 MB"
                disabled={isSubmitting}
              />
            </Card>
          </div>
        )}
      </div>

      <hr className={styles.divider} />

      {/* Section Kode Referral */}
      <div
        className={`${styles.formSection} ${styles.animateItem} slide-down`}
        style={{ animationDelay: '2.1s' }}
      >
        <div>
          <h3>
            Kode referral{' '}
            <span className={styles.optionalText}>(opsional)</span>
          </h3>
          <p>Isi jika Anda menerima kode referral dari mitra UI-Solutions.</p>
        </div>

        <div className={styles.referralInputGroup}>
          <div className={styles.referralInputWrapper}>
            <Input
              label="Kode referral"
              placeholder="Contoh: PARTNER2026"
              value={formData.referralCode || ''}
              onChange={(e) => handleChange('referralCode', e.target.value)}
              disabled={isSubmitting}
            />
          </div>
          <Button
            type="button"
            variant="white"
            className={styles.checkCodeBtn}
            disabled={isSubmitting}
          >
            Periksa kode
          </Button>
        </div>
      </div>

      <hr className={styles.divider} />

      {/* Bottom Action Footer */}
      <div
        className={`${styles.submitSection} ${styles.animateItem} slide-down`}
        style={{ animationDelay: '2.4s' }}
      >
        <div>
          <p>
            Setelah mendaftar, tautan verifikasi akan dikirim ke alamat email
            Anda.
          </p>

          {error && <Alert type="error">{error}</Alert>}
        </div>

        <Button
          type="submit"
          variant="yellow"
          icon="arrow"
          className={styles.submitBtn}
          loading={isSubmitting}
          disabled={isSubmitting}
        >
          Buat akun
        </Button>
      </div>
    </form>
  );
}
