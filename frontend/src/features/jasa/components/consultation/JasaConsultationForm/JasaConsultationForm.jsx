import { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';

import Card from '@/components/ui/Card/Card';
import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import FileUpload from '@/components/ui/FileUpload/FileUpload';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Button from '@/components/ui/Button/Button';
import Badge from '@/components/ui/Badge/Badge';
import Alert from '@/components/ui/Alert/Alert';

import useForm from '@/hooks/useForm';
import { validateRequired, validateEmail } from '@/utils/validators';

import styles from './JasaConsultationForm.module.css';

const validators = {
  institutionName: (data) =>
    validateRequired(data.institutionName, 'Nama instansi / perusahaan'),
  institutionType: (data) =>
    validateRequired(data.institutionType, 'Jenis institusi'),
  picName: (data) => validateRequired(data.picName, 'Nama PIC'),
  picPosition: (data) => validateRequired(data.picPosition, 'Jabatan PIC'),
  email: (data) => validateEmail(data.email),
  whatsapp: (data) => validateRequired(data.whatsapp, 'Nomor WhatsApp'),

  projectTitle: (data) =>
    validateRequired(data.projectTitle, 'Judul kebutuhan proyek'),
  serviceType: (data) => validateRequired(data.serviceType, 'Jenis layanan'),
  usagePurpose: (data) =>
    validateRequired(data.usagePurpose, 'Tujuan penggunaan jasa'),
  projectLocation: (data) =>
    validateRequired(data.projectLocation, 'Lokasi proyek'),
  projectDescription: (data) =>
    validateRequired(data.projectDescription, 'Deskripsi kebutuhan'),

  deadline: (data) => validateRequired(data.deadline, 'Deadline kebutuhan'),
  urgency: (data) => validateRequired(data.urgency, 'Tingkat urgensi'),
  budget: (data) => validateRequired(data.budget, 'Estimasi budget'),
  consultationMethod: (data) =>
    validateRequired(data.consultationMethod, 'Metode konsultasi'),
};

export default function JasaConsultationForm({
  jasaId,
  onBack,
  onSubmit,
  status = 'pending',
  isAdmin = false,
  onFinishOrder,
  readOnly = false,
  initialData = null,
  adminActions = null,
}) {
  const [showErrorAlert, setShowErrorAlert] = useState(false);

  const initialValues = {
    institutionName: '',
    institutionType: '',
    picName: '',
    picPosition: '',
    email: '',
    whatsapp: '',

    projectTitle: '',
    serviceType: '',
    usagePurpose: '',
    projectLocation: '',
    projectDescription: '',

    hasDesign: '',
    material: '',
    designFile: null,
    referenceLink: '',
    length: '',
    width: '',
    height: '',
    dimensionUnit: 'cm',

    deadline: '',
    urgency: '',
    budget: '',

    consultationMethod: '',
  };

  const {
    formData: values,
    errors,
    handleChange,
    handleBlur,
    validate,
  } = useForm({ ...initialValues, ...(initialData ?? {}) }, validators);

  const handleSubmit = (event) => {
    event.preventDefault();

    const isValid = validate();
    setShowErrorAlert(!isValid);
    if (!isValid) return;

    // 👇 Masukkan jasaId ke dalam data yang dikirim
    onSubmit(event, {
      ...values,
      jasaId: jasaId,
    });
  };

  return (
    <form className={styles.formContainer} onSubmit={handleSubmit} noValidate>
      <fieldset
        disabled={readOnly}
        style={{
          display: 'contents',
          border: 0,
          padding: 0,
          margin: 0,
          pointerEvents: readOnly ? 'none' : undefined,
        }}
      >
      {/* Section 1: Informasi Institusi & PIC */}
      <Card className={styles.sectionCard} variant="noBorder">
        <div className={styles.sectionHeader}>
          <div className={styles.stepCircle}>1</div>
          <div>
            <h3 className={styles.sectionTitle}>Informasi Institusi & PIC</h3>
            <span className={styles.sectionDesc}>
              Data penanggung jawab proyek
            </span>
          </div>
        </div>

        <hr className={styles.divider} />

        <div className={styles.formGrid}>
          <Input
            label="Nama Instansi / Perusahaan"
            name="institutionName"
            placeholder="PT. Contoh Indonesia"
            value={values.institutionName}
            onChange={(e) => handleChange('institutionName', e.target.value)}
            onBlur={() => handleBlur('institutionName')}
            error={errors.institutionName}
            required
          />

          <Dropdown
            label="Jenis Institusi"
            name="institutionType"
            placeholder="Pilih jenis institusi"
            options={[
              { value: 'company', label: 'Perusahaan' },
              { value: 'university', label: 'Perguruan Tinggi' },
              { value: 'government', label: 'Instansi Pemerintah' },
              { value: 'individual', label: 'Perorangan' },
              { value: 'other', label: 'Lainnya' },
            ]}
            value={values.institutionType}
            onChange={(value) => handleChange('institutionType', value)}
            onBlur={() => handleBlur('institutionType')}
            error={errors.institutionType}
            required
          />

          <Input
            label="Nama PIC"
            name="picName"
            placeholder="Nama lengkap"
            value={values.picName}
            onChange={(e) =>
              handleChange(
                'picName',
                e.target.value.replace(/[^\p{L}\s]/gu, '')
              )
            }
            onBlur={() => handleBlur('picName')}
            error={errors.picName}
            required
          />

          <Input
            label="Jabatan PIC"
            name="picPosition"
            placeholder="Manajer, Direktur, dll."
            value={values.picPosition}
            onChange={(e) => handleChange('picPosition', e.target.value)}
            onBlur={() => handleBlur('picPosition')}
            error={errors.picPosition}
            required
          />

          <Input
            type="email"
            label="Email"
            name="email"
            placeholder="alamatemail@gmail.com"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            error={errors.email}
            required
          />

          <Input
            label="Nomor WhatsApp"
            name="whatsapp"
            placeholder="08xxxxxxxxxx"
            value={values.whatsapp}
            onChange={(e) =>
              handleChange(
                'whatsapp',
                e.target.value.replace(/(?!^)\+|[^0-9+]/g, '')
              )
            }
            onBlur={() => handleBlur('whatsapp')}
            error={errors.whatsapp}
            required
          />
        </div>
      </Card>

      {/* Section 2: Detail Proyek */}
      <Card className={styles.sectionCard} variant="noBorder">
        <div className={styles.sectionHeader}>
          <div className={styles.stepCircle}>2</div>
          <div>
            <h3 className={styles.sectionTitle}>Detail Proyek</h3>
            <span className={styles.sectionDesc}>
              Informasi umum tentang kebutuhan proyek
            </span>
          </div>
        </div>

        <hr className={styles.divider} />

        <div className={styles.formGrid}>
          <div className={styles.fullWidth}>
            <Input
              label="Judul Kebutuhan Proyek"
              name="projectTitle"
              placeholder="Contoh: Prototype Alat Ukur Tekanan Darah Portabel"
              value={values.projectTitle}
              onChange={(e) => handleChange('projectTitle', e.target.value)}
              onBlur={() => handleBlur('projectTitle')}
              error={errors.projectTitle}
              required
            />
          </div>

          <Dropdown
            label="Jenis Layanan"
            name="serviceType"
            placeholder="Pilih jenis layanan"
            options={[
              { value: 'desain', label: 'Desain Produk' },
              { value: 'prototyping', label: 'Pembuatan Prototype' },
              { value: 'testing', label: 'Pengujian Produk' },
              { value: 'consultation', label: 'Konsultasi Teknis' },
            ]}
            value={values.serviceType}
            onChange={(value) => handleChange('serviceType', value)}
            onBlur={() => handleBlur('serviceType')}
            error={errors.serviceType}
            required
          />

          <Dropdown
            label="Tujuan Penggunaan Jasa"
            name="usagePurpose"
            placeholder="Pilih tujuan"
            options={[
              { value: 'riset', label: 'Riset' },
              { value: 'development', label: 'Pengembangan Produk' },
              { value: 'commercial', label: 'Komersial' },
              { value: 'education', label: 'Pendidikan' },
              { value: 'other', label: 'Lainnya' },
            ]}
            value={values.usagePurpose}
            onChange={(value) => handleChange('usagePurpose', value)}
            onBlur={() => handleBlur('usagePurpose')}
            error={errors.usagePurpose}
            required
          />

          <div className={styles.fullWidth}>
            <Input
              label="Lokasi Proyek"
              name="projectLocation"
              placeholder="Kota, Provinsi"
              value={values.projectLocation}
              onChange={(e) => handleChange('projectLocation', e.target.value)}
              onBlur={() => handleBlur('projectLocation')}
              error={errors.projectLocation}
              required
            />
          </div>

          <div className={styles.fullWidth}>
            <Textarea
              label="Deskripsi Singkat Kebutuhan"
              name="projectDescription"
              placeholder="Jelaskan kebutuhan prototype Anda secara detail — fungsi, target pengguna, kondisi penggunaan, dll."
              value={values.projectDescription}
              onChange={(e) =>
                handleChange('projectDescription', e.target.value)
              }
              onBlur={() => handleBlur('projectDescription')}
              error={errors.projectDescription}
              required
            />
          </div>
        </div>
      </Card>

      {/* Section 3: Spesifikasi Teknis */}
      <Card className={styles.sectionCard} variant="noBorder">
        <div className={styles.sectionHeader}>
          <div className={styles.stepCircle}>3</div>
          <div>
            <h3 className={styles.sectionTitle}>Spesifikasi Teknis</h3>
            <span className={styles.sectionDesc}>
              Referensi desain dan dimensi produk
            </span>
          </div>
        </div>

        <hr className={styles.divider} />

        <div className={styles.formGrid}>
          <Dropdown
            label="Sudah Memiliki Desain?"
            name="hasDesign"
            placeholder="Pilih jawaban"
            options={[
              { value: 'yes', label: 'Ya, sudah ada' },
              { value: 'no', label: 'Belum ada' },
            ]}
            value={values.hasDesign}
            onChange={(value) => handleChange('hasDesign', value)}
            onBlur={() => handleBlur('hasDesign')}
            error={errors.hasDesign}
          />

          <Input
            label="Material Yang Diinginkan (opsional)"
            name="material"
            placeholder="Contoh: Aluminium, ABS, Stainless"
            value={values.material}
            onChange={(e) => handleChange('material', e.target.value)}
          />

          <FileUpload
            label="Upload File Desain / Referensi (opsional)"
            hint="PDF, gambar, CAD, ZIP — maks. 20MB"
            name="designFile"
            onChange={(file) => handleChange('designFile', file)}
          />

          <Input
            label="Link Referensi (opsional)"
            name="referenceLink"
            placeholder="https://"
            value={values.referenceLink}
            onChange={(e) => handleChange('referenceLink', e.target.value)}
          />

          <div className={styles.fullWidth}>
            <label className={styles.labelGroup}>
              Estimasi Dimensi Produk (P × L × T) (opsional)
            </label>

            <div className={styles.dimensionRow}>
              <Input
                type="number"
                name="length"
                placeholder="Panjang"
                value={values.length}
                onChange={(e) => handleChange('length', e.target.value)}
              />

              <span>×</span>

              <Input
                type="number"
                name="width"
                placeholder="Lebar"
                value={values.width}
                onChange={(e) => handleChange('width', e.target.value)}
              />

              <span>×</span>

              <Input
                type="number"
                name="height"
                placeholder="Tinggi"
                value={values.height}
                onChange={(e) => handleChange('height', e.target.value)}
              />

              <Dropdown
                name="dimensionUnit"
                options={[
                  { value: 'cm', label: 'cm' },
                  { value: 'mm', label: 'mm' },
                ]}
                value={values.dimensionUnit}
                onChange={(value) => handleChange('dimensionUnit', value)}
              />
            </div>

            <span className={styles.fieldHint}>
              Kosongkan jika belum diketahui
            </span>
          </div>
        </div>
      </Card>

      {/* Section 4: Timeline & Budget */}
      <Card className={styles.sectionCard} variant="noBorder">
        <div className={styles.sectionHeader}>
          <div className={styles.stepCircle}>4</div>
          <div>
            <h3 className={styles.sectionTitle}>Timeline & Budget</h3>
            <span className={styles.sectionDesc}>
              Estimasi waktu dan anggaran proyek
            </span>
          </div>
        </div>

        <hr className={styles.divider} />

        <div className={styles.formGrid}>
          <Input
            type="date"
            label="Deadline Kebutuhan"
            name="deadline"
            value={values.deadline}
            onChange={(e) => handleChange('deadline', e.target.value)}
            onBlur={() => handleBlur('deadline')}
            error={errors.deadline}
            required
          />

          <Dropdown
            label="Tingkat Urgensi"
            name="urgency"
            placeholder="Pilih tingkat urgensi"
            options={[
              { value: 'low', label: 'Rendah' },
              { value: 'normal', label: 'Normal' },
              { value: 'high', label: 'Tinggi' },
            ]}
            value={values.urgency}
            onChange={(value) => handleChange('urgency', value)}
            onBlur={() => handleBlur('urgency')}
            error={errors.urgency}
            required
          />

          <Dropdown
            label="Estimasi Budget"
            name="budget"
            placeholder="Pilih estimasi budget"
            options={[
              { value: 'under-50m', label: '< 50 juta' },
              { value: '50-100m', label: '50–100 juta' },
              { value: '100-500m', label: '100–500 juta' },
              { value: 'above-500m', label: '> 500 juta' },
            ]}
            value={values.budget}
            onChange={(value) => handleChange('budget', value)}
            onBlur={() => handleBlur('budget')}
            error={errors.budget}
            required
          />
        </div>
      </Card>

      {/* Section 5: Preferensi Konsultasi */}
      <Card className={styles.sectionCard} variant="noBorder">
        <div className={styles.sectionHeader}>
          <div className={styles.stepCircle}>5</div>
          <div>
            <h3 className={styles.sectionTitle}>Preferensi Konsultasi</h3>
            <span className={styles.sectionDesc}>
              Metode dan jadwal yang Anda inginkan
            </span>
          </div>
        </div>

        <hr className={styles.divider} />

        <div className={styles.formGrid}>
          <div className={styles.fullWidth}>
            <Dropdown
              label="Metode Konsultasi"
              name="consultationMethod"
              placeholder="-- Pilih metode --"
              options={[
                { value: 'online', label: 'Online Meeting' },
                { value: 'offline', label: 'Tatap Muka' },
              ]}
              value={values.consultationMethod}
              onChange={(value) => handleChange('consultationMethod', value)}
              onBlur={() => handleBlur('consultationMethod')}
              error={errors.consultationMethod}
              required
            />
          </div>
        </div>
      </Card>

      </fieldset>

      {showErrorAlert && (
        <Alert type="error">
          Mohon periksa kembali formulir Anda. Pastikan semua field wajib telah
          diisi dengan benar.
        </Alert>
      )}

      <div className={styles.actionRow}>
        {!adminActions && (
          <Button variant="outlineYellowDarkText" type="button" onClick={onBack}>
            <ArrowLeft size={16} /> Kembali
          </Button>
        )}

        {!readOnly && !isAdmin && status === 'pending' && (
          <Button variant="yellowDarkText" type="submit">
            <Check size={16} /> Kirim Permintaan Konsultasi
          </Button>
        )}

        {!isAdmin && status === 'processing' && (
          <Button
            variant="yellowDarkText"
            type="button"
            onClick={onFinishOrder}
          >
            <Check size={16} /> Selesaikan Pesanan
          </Button>
        )}

        {adminActions}

        {status === 'finished' && (
          <Badge variant="success" size="large">
            Pesanan Selesai
          </Badge>
        )}
      </div>
    </form>
  );
}
