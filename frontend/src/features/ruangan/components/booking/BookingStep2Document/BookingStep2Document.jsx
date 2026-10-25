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

import Card from '@/components/ui/Card/Card';
import Input from '@/components/ui/Input/Input';
import FileUpload from '@/components/ui/FileUpload/FileUpload';
import Button from '@/components/ui/Button/Button';

import styles from './BookingStep2Document.module.css';

export default function BookingStep2Document({
  formData = {},
  onChange,
  onPrev,
  onNext,
  savedDocuments = {
    ktpNumber: '5555555',
    hasKtpFile: true,
    npwpNumber: '5555555',
    hasNpwpFile: true,
  },
}) {
  const handleTypeSelect = (type) => {
    onChange?.('bookingType', type);
  };

  const handleSourceChange = (useSaved) => {
    onChange?.('useSavedData', useSaved);
  };

  return (
    <div className={styles.stepContainer}>
      <Card variant="noBorder" className={styles.formCard}>
        <div className={styles.formHeader}>
          <h2>Verifikasi Dokumen</h2>
          <p>Pilih tipe pemesanan dan lengkapi dokumen yang diperlukan</p>
        </div>

        <div className={styles.successAlert}>
          Data booking berhasil disimpan.
        </div>

        <div className={styles.sectionGroup}>
          <h3 className={styles.sectionTitle}>Tipe Pemesanan</h3>

          <div className={styles.typeGrid}>
            {/* Card Perusahaan / Lembaga */}
            <div
              className={`${styles.typeCard} ${formData.bookingType === 'company' ? styles.activeTypeCard : ''}`}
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

            {/* Card Individu / Pribadi */}
            <div
              className={`${styles.typeCard} ${formData.bookingType === 'individual' ? styles.activeTypeCard : ''}`}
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

        {/* Saved Data Card */}
        {formData.bookingType && (
          <div className={styles.savedDataCard}>
            <FaCircleCheck size={20} className={styles.checkIcon} />
            <div className={styles.savedDataContent}>
              <span className={styles.savedDataTitle}>
                Data Dokumen Ditemukan di Profil
              </span>
              <div className={styles.documentMetaList}>
                {formData.bookingType === 'company' ? (
                  <>
                    <div className={styles.metaRow}>
                      <span>No. NPWP:</span>{' '}
                      <strong>{savedDocuments.npwpNumber}</strong>
                    </div>
                    <div className={styles.metaRow}>
                      <span>File NPWP:</span>{' '}
                      <span className={styles.statusAvailable}>Tersedia</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className={styles.metaRow}>
                      <span>No. KTP:</span>{' '}
                      <strong>{savedDocuments.ktpNumber}</strong>
                    </div>
                    <div className={styles.metaRow}>
                      <span>File KTP:</span>{' '}
                      <span className={styles.statusAvailable}>Tersedia</span>
                    </div>
                    <div className={styles.metaRow}>
                      <span>No. NPWP:</span>{' '}
                      <strong>{savedDocuments.npwpNumber}</strong>
                    </div>
                    <div className={styles.metaRow}>
                      <span>File NPWP:</span>{' '}
                      <span className={styles.statusAvailable}>Tersedia</span>
                    </div>
                  </>
                )}
              </div>

              {/* Radio Options Data Source */}
              <div className={styles.radioGroup}>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="documentSource"
                    checked={formData.useSavedData === true}
                    onChange={() => handleSourceChange(true)}
                  />
                  <span>Gunakan data yang tersimpan di profil</span>
                </label>

                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="documentSource"
                    checked={formData.useSavedData === false}
                    onChange={() => handleSourceChange(false)}
                  />
                  <span>Gunakan data berbeda untuk pemesanan ini</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Section Form Upload New Document */}
        {formData.bookingType && formData.useSavedData === false && (
          <div className={styles.uploadSectionGroup}>
            <h3 className={styles.sectionTitle}>Upload Dokumen</h3>

            {/* Form Perusahaan / Lembaga */}
            {formData.bookingType === 'company' && (
              <Card variant="default" className={styles.docCard}>
                <div className={styles.docHeader}>
                  <FileText size={18} className={styles.docIconGreen} />
                  <h4>NPWP Perusahaan</h4>
                </div>
                <div className={styles.docFormGrid}>
                  <Input
                    label="Nomor NPWP"
                    required
                    placeholder="Masukkan nomor NPWP"
                    value={formData.companyNpwpNumber || ''}
                    onChange={(e) =>
                      onChange?.('companyNpwpNumber', e.target.value)
                    }
                  />
                  <FileUpload
                    label="Upload File NPWP"
                    required
                    accept=".pdf,.jpg,.jpeg,.png"
                    file={formData.companyNpwpFile}
                    onChange={(file) => onChange?.('companyNpwpFile', file)}
                    hint="Format: PDF, JPG, JPEG, PNG. Maks: 2MB"
                  />
                </div>
              </Card>
            )}

            {/* Form Individu / Pribadi */}
            {formData.bookingType === 'individual' && (
              <>
                <Card variant="default" className={styles.docCard}>
                  <div className={styles.docHeader}>
                    <CreditCard size={18} className={styles.docIconBlue} />
                    <h4>KTP (Kartu Tanda Penduduk)</h4>
                  </div>
                  <div className={styles.docFormGrid}>
                    <Input
                      label="Nomor KTP"
                      required
                      placeholder="Masukkan 16 digit nomor KTP"
                      value={formData.ktpNumber || ''}
                      onChange={(e) => onChange?.('ktpNumber', e.target.value)}
                    />
                    <FileUpload
                      label="Upload File KTP"
                      required
                      accept=".pdf,.jpg,.jpeg,.png"
                      file={formData.ktpFile}
                      onChange={(file) => onChange?.('ktpFile', file)}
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
                      required
                      placeholder="Masukkan nomor NPWP"
                      value={formData.npwpNumber || ''}
                      onChange={(e) => onChange?.('npwpNumber', e.target.value)}
                    />
                    <FileUpload
                      label="Upload File NPWP"
                      required
                      accept=".pdf,.jpg,.jpeg,.png"
                      file={formData.npwpFile}
                      onChange={(file) => onChange?.('npwpFile', file)}
                      hint="Format: PDF, JPG, JPEG, PNG. Maks: 2MB"
                    />
                  </div>
                </Card>
              </>
            )}
          </div>
        )}

        {/* Banner Document Verification */}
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
                Jika data sudah ada di profil, Anda bisa langsung menggunakannya
              </li>
              <li>Data yang diupload baru akan tersimpan ke profil Anda</li>
              <li>Format yang diterima: PDF, JPG, JPEG, PNG (maks 2MB)</li>
            </ul>
          </div>
        </div>

        {/* Bottom Nav Buttons */}
        <div className={styles.navigationRow}>
          <Button variant="outlineYellowDarkText" onClick={onPrev}>
            <ChevronLeft size={18} /> Kembali
          </Button>

          <Button variant="yellowDarkText" onClick={onNext}>
            Lanjut ke Pilih Add-on <ChevronRight size={18} />
          </Button>
        </div>
      </Card>
    </div>
  );
}
