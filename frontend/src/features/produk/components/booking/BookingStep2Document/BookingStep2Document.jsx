import { useEffect, useState } from 'react';
import {
  Building2,
  User,
  ChevronLeft,
  ChevronRight,
  FileText,
  CreditCard,
} from 'lucide-react';
import { FaCircleCheck } from 'react-icons/fa6';
import { IoInformationCircle } from 'react-icons/io5';

import BookingStep2DocumentSkeleton from './BookingStep2DocumentSkeleton';
import Card from '@/components/ui/Card/Card';
import Input from '@/components/ui/Input/Input';
import FileUpload from '@/components/ui/FileUpload/FileUpload';
import Button from '@/components/ui/Button/Button';
import Alert from '@/components/ui/Alert/Alert';

import useForm from '@/hooks/useForm';
import {
  validateRequired,
  validateKtpNumberRequired,
  validateNpwp16Required,
  sanitizeKtpNumber,
  formatNpwp16,
} from '@/utils/validators';

import { getMeApi } from '@/features/auth/services/authService'; 

import styles from './BookingStep2Document.module.css';

export default function BookingStep2Document({
  formData = {},
  onPrev,
  onNext,
}) {
  const [savedDocuments, setSavedDocuments] = useState({});
  const [fetchingDocs, setFetchingDocs] = useState(true);

  const initialValues = {
    bookingType: formData.bookingType || '',
    useSavedData: formData.useSavedData ?? null,

    companyNpwpNumber: formData.companyNpwpNumber || '',
    companyNpwpFile: formData.companyNpwpFile || null,

    ktpNumber: formData.ktpNumber || '',
    ktpFile: formData.ktpFile || null,

    npwpNumber: formData.npwpNumber || '',
    npwpFile: formData.npwpFile || null,
  };

  useEffect(() => {
    const fetchUserDocs = async () => {
      try {
        const response = await getMeApi();
        const user = response?.data?.user || response?.user || response;

        if (user) {
          setSavedDocuments({
            ktpNumber: user.no_ktp || '',
            hasKtpFile: Boolean(user.foto_ktp), 
            npwpNumber: user.no_npwp || '',
            hasNpwpFile: Boolean(user.foto_npwp), 
            companyNpwpNumber: user.no_npwp || '',
            hasCompanyNpwpFile: Boolean(user.foto_npwp),
          });
        }
      } catch (error) {
        console.error("Gagal ambil dokumen user:", error);
      } finally {
        setFetchingDocs(false);
      }
    };

    fetchUserDocs();
  }, []);

  const checkSavedDocuments = (bookingType) => {
    if (!savedDocuments) return false;

    if (bookingType === 'company') {
      return Boolean(
        (savedDocuments.companyNpwpNumber || savedDocuments.npwpNumber) &&
        (savedDocuments.hasCompanyNpwpFile ?? savedDocuments.hasNpwpFile)
      );
    }

    if (bookingType === 'individual') {
      return Boolean(
        savedDocuments.ktpNumber &&
        savedDocuments.hasKtpFile &&
        savedDocuments.npwpNumber &&
        savedDocuments.hasNpwpFile
      );
    }

    return false;
  };

  const validators = {
    bookingType: (data) => validateRequired(data.bookingType, 'Tipe pemesanan'),

    useSavedData: (data) => {
      if (!data.bookingType || !checkSavedDocuments(data.bookingType)) {
        return '';
      }
      return data.useSavedData === null
        ? 'Silakan pilih sumber data dokumen'
        : '';
    },

    companyNpwpNumber: (data) =>
      data.bookingType === 'company' &&
      (!checkSavedDocuments(data.bookingType) || data.useSavedData === false)
        ? validateNpwp16Required(data.companyNpwpNumber)
        : '',

    companyNpwpFile: (data) =>
      data.bookingType === 'company' &&
      (!checkSavedDocuments(data.bookingType) || data.useSavedData === false)
        ? data.companyNpwpFile
          ? ''
          : 'File NPWP perusahaan wajib diunggah'
        : '',

    ktpNumber: (data) =>
      data.bookingType === 'individual' &&
      (!checkSavedDocuments(data.bookingType) || data.useSavedData === false)
        ? validateKtpNumberRequired(data.ktpNumber)
        : '',

    ktpFile: (data) =>
      data.bookingType === 'individual' &&
      (!checkSavedDocuments(data.bookingType) || data.useSavedData === false)
        ? data.ktpFile
          ? ''
          : 'File KTP wajib diunggah'
        : '',

    npwpNumber: (data) =>
      data.bookingType === 'individual' &&
      (!checkSavedDocuments(data.bookingType) || data.useSavedData === false)
        ? validateNpwp16Required(data.npwpNumber)
        : '',

    npwpFile: (data) =>
      data.bookingType === 'individual' &&
      (!checkSavedDocuments(data.bookingType) || data.useSavedData === false)
        ? data.npwpFile
          ? ''
          : 'File NPWP wajib diunggah'
        : '',
  };

  const {
    formData: values,
    setFormData,
    errors,
    handleChange,
    handleBlur,
    validate,
  } = useForm(initialValues, validators);

  const hasSavedDocuments = checkSavedDocuments(values.bookingType);

  const handleTypeSelect = (type) => {
    setFormData((prev) => {
      const updated = {
        ...prev,
        bookingType: type,
        useSavedData: checkSavedDocuments(type) ? true : false,
      };

      // AUTO-FILL KOLOM KALAU DATA PROFIL LENGKAP
      if (checkSavedDocuments(type)) {
        if (type === 'company') {
          updated.companyNpwpNumber = savedDocuments.companyNpwpNumber;
        } else if (type === 'individual') {
          updated.ktpNumber = savedDocuments.ktpNumber;
          updated.npwpNumber = savedDocuments.npwpNumber;
        }
      }

      return updated;
    });
  };

  // 👇 LOGIKA RADIO BUTTON YANG LEBIH BERSIH & GAK NGELOCK
  const handleSourceChange = (useSaved) => {
    setFormData((prev) => {
      const updated = {
        ...prev,
        useSavedData: useSaved,
      };

      // Kalau pilih "Gunakan data profil", otomatis isi form
      if (useSaved) {
        if (prev.bookingType === 'company') {
          updated.companyNpwpNumber = savedDocuments.companyNpwpNumber;
          updated.companyNpwpFile = null; // Reset file manual
        } else if (prev.bookingType === 'individual') {
          updated.ktpNumber = savedDocuments.ktpNumber;
          updated.npwpNumber = savedDocuments.npwpNumber;
          updated.ktpFile = null; // Reset file manual
          updated.npwpFile = null; // Reset file manual
        }
      } else {
        // Kalau pilih "Gunakan data berbeda", kosongin form biar user isi manual
        if (prev.bookingType === 'company') {
          updated.companyNpwpNumber = '';
        } else if (prev.bookingType === 'individual') {
          updated.ktpNumber = '';
          updated.npwpNumber = '';
        }
      }

      return updated;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    onNext(values);
  };

  const selectionError = errors.bookingType || errors.useSavedData;

  if (fetchingDocs) {
    return <BookingStep2DocumentSkeleton />;
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className={styles.stepContainer}>
        <Card variant="noBorder" className={styles.formCard}>
          <div className={styles.formHeader}>
            <h2>Verifikasi Dokumen</h2>
            <p>Pilih tipe pemesanan dan lengkapi dokumen yang diperlukan</p>
          </div>

          <div className={styles.successAlert}>
            Data booking berhasil disimpan.
          </div>

          {selectionError && <Alert type="error">{selectionError}</Alert>}

          <div className={styles.sectionGroup}>
            <h3 className={styles.sectionTitle}>Tipe Pemesanan</h3>

            <div className={styles.typeGrid}>
              <div
                className={`${styles.typeCard} ${
                  values.bookingType === 'company' ? styles.activeTypeCard : ''
                }`}
                onClick={() => handleTypeSelect('company')}
              >
                <div className={styles.typeHeader}>
                  <div className={styles.iconBox}>
                    <Building2 size={24} className={styles.typeIcon} />
                  </div>
                  <div className={styles.typeText}>
                    <h3>Perusahaan / Lembaga</h3>
                    <span className={styles.typeSubtitle}>
                      Unit Kerja / Sekolah / Fakultas
                    </span>
                  </div>
                </div>
                <div className={styles.reqInfo}>
                  Memerlukan: <strong>NPWP Perusahaan</strong>
                </div>
              </div>

              <div
                className={`${styles.typeCard} ${
                  values.bookingType === 'individual'
                    ? styles.activeTypeCard
                    : ''
                }`}
                onClick={() => handleTypeSelect('individual')}
              >
                <div className={styles.typeHeader}>
                  <div className={styles.iconBox}>
                    <User size={24} className={styles.typeIcon} />
                  </div>
                  <div className={styles.typeText}>
                    <h3>Individu / Pribadi</h3>
                    <span className={styles.typeSubtitle}>Perorangan</span>
                  </div>
                </div>
                <div className={styles.reqInfo}>
                  Memerlukan: <strong>KTP + NPWP Pribadi</strong>
                </div>
              </div>
            </div>
          </div>

          {values.bookingType && hasSavedDocuments && (
            <div className={styles.savedDataCard}>
              <FaCircleCheck size={20} className={styles.checkIcon} />

              <div className={styles.savedDataContent}>
                <span className={styles.savedDataTitle}>
                  Data Dokumen Ditemukan di Profil
                </span>

                <div className={styles.documentMetaList}>
                  {values.bookingType === 'company' ? (
                    <>
                      <div className={styles.metaRow}>
                        <span>No. NPWP:</span>
                        <strong>
                          {savedDocuments.companyNpwpNumber || '-'}
                        </strong>
                      </div>
                      <div className={styles.metaRow}>
                        <span>File NPWP:</span>
                        <span className={styles.statusAvailable}>Tersedia</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={styles.metaRow}>
                        <span>No. KTP:</span>
                        <strong>{savedDocuments.ktpNumber || '-'}</strong>
                      </div>
                      <div className={styles.metaRow}>
                        <span>File KTP:</span>
                        <span className={styles.statusAvailable}>Tersedia</span>
                      </div>
                      <div className={styles.metaRow}>
                        <span>No. NPWP:</span>
                        <strong>{savedDocuments.npwpNumber || '-'}</strong>
                      </div>
                      <div className={styles.metaRow}>
                        <span>File NPWP:</span>
                        <span className={styles.statusAvailable}>Tersedia</span>
                      </div>
                    </>
                  )}
                </div>

                <div className={styles.radioGroup}>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="documentSource"
                      checked={values.useSavedData === true}
                      onChange={() => handleSourceChange(true)}
                    />
                    <span>Gunakan data yang tersimpan di profil</span>
                  </label>

                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="documentSource"
                      checked={values.useSavedData === false}
                      onChange={() => handleSourceChange(false)}
                    />
                    <span>Gunakan data berbeda untuk pemesanan ini</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {values.bookingType &&
            (!hasSavedDocuments || values.useSavedData === false) && (
              <div className={styles.uploadSectionGroup}>
                <h3 className={styles.sectionTitle}>Upload Dokumen</h3>

                {values.bookingType === 'company' && (
                  <Card variant="default" className={styles.docCard}>
                    <div className={styles.docHeader}>
                      <FileText size={18} className={styles.docIconGreen} />
                      <h4>NPWP Perusahaan</h4>
                    </div>

                    <div className={styles.docFormGrid}>
                      <Input
                        label="Nomor NPWP"
                        name="companyNpwpNumber"
                        required
                        placeholder="001.234.567.8-012.345"
                        value={values.companyNpwpNumber}
                        onChange={(e) =>
                          handleChange(
                            'companyNpwpNumber',
                            formatNpwp16(e.target.value)
                          )
                        }
                        onBlur={() => handleBlur('companyNpwpNumber')}
                        error={errors.companyNpwpNumber}
                      />

                      <FileUpload
                        label="Upload File NPWP"
                        required
                        accept=".pdf,.jpg,.jpeg,.png"
                        file={values.companyNpwpFile}
                        onChange={(file) =>
                          handleChange('companyNpwpFile', file)
                        }
                        error={errors.companyNpwpFile}
                        hint="Format: PDF, JPG, JPEG, PNG. Maks: 2MB"
                      />
                    </div>
                  </Card>
                )}

                {values.bookingType === 'individual' && (
                  <>
                    <Card variant="default" className={styles.docCard}>
                      <div className={styles.docHeader}>
                        <CreditCard size={18} className={styles.docIconBlue} />
                        <h4>KTP (Kartu Tanda Penduduk)</h4>
                      </div>

                      <div className={styles.docFormGrid}>
                        <Input
                          label="Nomor KTP"
                          name="ktpNumber"
                          required
                          placeholder="Masukkan 16 digit nomor KTP"
                          value={values.ktpNumber}
                          onChange={(e) =>
                            handleChange(
                              'ktpNumber',
                              sanitizeKtpNumber(e.target.value)
                            )
                          }
                          onBlur={() => handleBlur('ktpNumber')}
                          error={errors.ktpNumber}
                        />

                        <FileUpload
                          label="Upload File KTP"
                          required
                          accept=".pdf,.jpg,.jpeg,.png"
                          file={values.ktpFile}
                          onChange={(file) => handleChange('ktpFile', file)}
                          error={errors.ktpFile}
                          hint="Format: PDF, JPG, JPEG, PNG. Maks: 2MB"
                        />
                      </div>
                    </Card>

                    <Card variant="default" className={styles.docCard}>
                      <div className={styles.docHeader}>
                        <FileText size={18} className={styles.docIconGreen} />
                        <h4>NPWP Pribadi</h4>
                      </div>

                      <div className={styles.docFormGrid}>
                        <Input
                          label="Nomor NPWP"
                          name="npwpNumber"
                          required
                          placeholder="16 digit (sama dengan NIK)"
                          value={values.npwpNumber}
                          onChange={(e) =>
                            handleChange(
                              'npwpNumber',
                              sanitizeKtpNumber(e.target.value)
                            )
                          }
                          onBlur={() => handleBlur('npwpNumber')}
                          error={errors.npwpNumber}
                        />

                        <FileUpload
                          label="Upload File NPWP"
                          required
                          accept=".pdf,.jpg,.jpeg,.png"
                          file={values.npwpFile}
                          onChange={(file) => handleChange('npwpFile', file)}
                          error={errors.npwpFile}
                          hint="Format: PDF, JPG, JPEG, PNG. Maks: 2MB"
                        />
                      </div>
                    </Card>
                  </>
                )}
              </div>
            )}

          <div className={styles.infoBanner}>
            <IoInformationCircle size={18} className={styles.infoIcon} />

            <div className={styles.infoBannerContent}>
              <div className={styles.infoBannerHeader}>
                <span>Tentang Verifikasi Dokumen:</span>
              </div>

              <ul className={styles.infoList}>
                <li>
                  Dokumen diperlukan untuk proses administrasi dan penagihan
                </li>
                <li>
                  Jika data sudah ada di profil, Anda bisa langsung
                  menggunakannya
                </li>
                <li>Data yang diupload baru akan tersimpan ke profil Anda</li>
                <li>Format yang diterima: PDF, JPG, JPEG, PNG (maks 2MB)</li>
              </ul>
            </div>
          </div>

          <div className={styles.navigationRow}>
            <Button
              variant="outlineYellowDarkText"
              type="button"
              onClick={onPrev}
            >
              <ChevronLeft size={18} /> Kembali
            </Button>

            <Button variant="yellowDarkText" type="submit">
              Lanjut ke Review <ChevronRight size={18} />
            </Button>
          </div>
        </Card>
      </div>
    </form>
  );
}