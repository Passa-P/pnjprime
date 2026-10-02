import { useState } from 'react';
import { Check } from 'lucide-react';
import Input from '@/components/ui/Input/Input';
import styles from './ExternalRegisterForm.module.css';

import Textarea from '@/components/ui/Textarea/Textarea';
import FileUpload from '@/components/ui/FileUpload/FileUpload';
import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';

export default function ExternalRegisterForm({ accountType, onSubmit }) {
  const [formData, setFormData] = useState({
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
  });

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className={`container ${styles.formContainer}`}>
      {/* Banner Syarat Dokumen */}
      <div>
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
      <div className={styles.formSection}>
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
              handleFormChange('fullName', e.target.value)
            }
          />

          <Input
            label="Alamat email"
            type="email"
            placeholder="nama@contoh.com"
            value={formData.email}
            onChange={(e) => handleFormChange('email', e.target.value)}
          />

          <Input
            label="Nomor telepon/HP"
            placeholder="08xxxxxxxxxx"
            value={formData.phone}
            onChange={(e) => handleFormChange('phone', e.target.value)}
          />

          <div className={styles.passwordGrid}>
            <div>
              <Input
                label="Kata sandi"
                type="password"
                placeholder="Minimal 8 karakter"
                value={formData.password}
                onChange={(e) =>
                  handleFormChange('password', e.target.value)
                }
                hint="Gunakan huruf besar, huruf kecil, dan angka."
              />
            </div>

            <Input
              label="Konfirmasi kata sandi"
              type="password"
              placeholder="Ulangi kata sandi"
              value={formData.confirmPassword}
              onChange={(e) =>
                handleFormChange('confirmPassword', e.target.value)
              }
            />
          </div>
        </div>
      </div>

      <hr className={styles.divider} />

      {/* Inputs Form Detail Profil */}
      <div className={styles.formSection}>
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
              onChange={(e) =>
                handleFormChange('address', e.target.value)
              }
            />
          </div>
        )}

        {accountType === 'industri' && (
          <div className={styles.columnInputsGrid}>
            <Input
              label="Nama industri/perusahaan"
              placeholder="Contoh: PT Contoh Indonesia"
              value={formData.companyName}
              onChange={(e) =>
                handleFormChange('companyName', e.target.value)
              }
            />

            <Textarea
              label="Alamat lengkap industri/perusahaan"
              placeholder="Tuliskan alamat lengkap perusahaan"
              value={formData.companyDescription || ''}
              onChange={(e) =>
                handleFormChange('companyDescription', e.target.value)
              }
            />
          </div>
        )}

        {accountType === 'institusi' && (
          <div className={styles.columnInputsGrid}>
            <Input
              label="Nama institusi pendidikan"
              placeholder="Contoh: Politeknik Negeri Jakarta"
              value={formData.institutionName}
              onChange={(e) =>
                handleFormChange('institutionName', e.target.value)
              }
            />
          </div>
        )}
      </div>

      <hr className={styles.divider} />

      {/* Inputs Form Dokumen Pendukung */}
      <div className={styles.formSection}>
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
                  handleFormChange('ktpNumber', e.target.value)
                }
              />
              <FileUpload
                label="Foto KTP"
                accept="image/jpeg,image/png"
                file={formData.ktpFile}
                onChange={(file) => handleFormChange('ktpFile', file)}
                hint="JPG, JPEG, atau PNG · Maksimal 4 MB"
              />
            </Card>

            <Card variant="subtleGrey" className={styles.docCard}>
              <h4>Dokumen NPWP</h4>
              <Input
                label="Nomor NPWP"
                placeholder="Masukkan nomor NPWP"
                value={formData.npwpNumber || ''}
                onChange={(e) =>
                  handleFormChange('npwpNumber', e.target.value)
                }
              />
              <FileUpload
                label="Foto NPWP"
                accept="image/jpeg,image/png"
                file={formData.npwpFile}
                onChange={(file) => handleFormChange('npwpFile', file)}
                hint="JPG, JPEG, atau PNG · Maksimal 4 MB"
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
                  placeholder="Masukkan nomor NPWP"
                  value={formData.npwpNumber || ''}
                  onChange={(e) =>
                    handleFormChange('npwpNumber', e.target.value)
                  }
                />

                <div>
                  <FileUpload
                    label="Foto NPWP"
                    accept="image/jpeg,image/png"
                    file={formData.npwpFile}
                    onChange={(file) =>
                      handleFormChange('npwpFile', file)
                    }
                    hint="JPG, JPEG, atau PNG · Maksimal 4 MB"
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
                  handleFormChange('institutionIdNumber', e.target.value)
                }
              />
              <FileUpload
                label="Foto kartu identitas"
                accept="image/jpeg,image/png"
                file={formData.ktmFile}
                onChange={(file) => handleFormChange('ktmFile', file)}
                hint="JPG, JPEG, atau PNG · Maksimal 4 MB"
              />
            </Card>

            <Card variant="subtleGrey" className={styles.docCard}>
              <h4>Dokumen NPWP</h4>
              <Input
                label="Nomor NPWP"
                placeholder="Masukkan nomor NPWP"
                value={formData.npwpNumber || ''}
                onChange={(e) =>
                  handleFormChange('npwpNumber', e.target.value)
                }
              />
              <FileUpload
                label="Foto NPWP"
                accept="image/jpeg,image/png"
                file={formData.npwpFile}
                onChange={(file) => handleFormChange('npwpFile', file)}
                hint="JPG, JPEG, atau PNG · Maksimal 4 MB"
              />
            </Card>
          </div>
        )}
      </div>

      <hr className={styles.divider} />

      {/* Section Kode Referral */}
      <div className={styles.formSection}>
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
              onChange={(e) =>
                handleFormChange('referralCode', e.target.value)
              }
            />
          </div>
          <Button variant="white" className={styles.checkCodeBtn}>
            Periksa kode
          </Button>
        </div>
      </div>

      <hr className={styles.divider} />

      {/* Bottom Action Footer */}
      <div className={styles.submitSection}>
        <p>
          Setelah mendaftar, tautan verifikasi akan dikirim ke alamat email
          Anda.
        </p>
        <Button
          type="button"
          variant="yellow"
          icon="arrow"
          className={styles.submitBtn}
          onClick={onSubmit}
        >
          Buat akun
        </Button>
      </div>
    </div>
  );
}
