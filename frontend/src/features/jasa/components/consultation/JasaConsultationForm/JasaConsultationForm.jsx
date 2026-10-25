import { ArrowLeft, Check } from 'lucide-react';

import Card from '@/components/ui/Card/Card';
import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import FileUpload from '@/components/ui/FileUpload/FileUpload';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Button from '@/components/ui/Button/Button';
import styles from './JasaConsultationForm.module.css';

export default function JasaConsultationForm({ onBack, onSubmit }) {
  return (
    <form className={styles.formContainer} onSubmit={onSubmit}>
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
            placeholder="PT. Contoh Indonesia"
          />
          <Dropdown
            label="Jenis Institusi"
            placeholder="Pilih jenis institusi"
            options={[{ value: 'company', label: 'Perusahaan' }]}
          />
          <Input label="Nama PIC" placeholder="Nama lengkap" />
          <Input label="Jabatan PIC" placeholder="Manajer, Direktur, dll." />
          <Input
            label="Email"
            type="email"
            placeholder="alamatemail@gmail.com"
          />
          <Input label="Nomor WhatsApp" placeholder="08xxxxxxxxxx" />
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
              placeholder="Contoh: Prototype Alat Ukur Tekanan Darah Portabel"
            />
          </div>
          <Dropdown
            label="Jenis Layanan"
            placeholder="Pilih jenis layanan"
            options={[{ value: 'desain', label: 'Desain Produk' }]}
          />
          <Dropdown
            label="Tujuan Penggunaan Jasa"
            placeholder="Pilih tujuan"
            options={[{ value: 'riset', label: 'Riset' }]}
          />
          <div className={styles.fullWidth}>
            <Input label="Lokasi Proyek" placeholder="Kota, Provinsi" />
          </div>
          <div className={styles.fullWidth}>
            <Textarea
              label="Deskripsi Singkat Kebutuhan"
              placeholder="Jelaskan kebutuhan prototype Anda secara detail — fungsi, target pengguna, kondisi penggunaan, dll."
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
            options={[
              { value: 'yes', label: 'Ya, sudah ada' },
              { value: 'no', label: 'Belum ada' },
            ]}
          />
          <Input
            label="Material Yang Diinginkan (opsional)"
            placeholder="Contoh: Aluminium, ABS, Stainless"
          />
          <FileUpload
            label="Upload File Desain / Referensi (opsional)"
            hint="PDF, gambar, CAD, ZIP — maks. 20MB"
          />
          <Input label="Link Referensi (opsional)" placeholder="https://" />

          <div className={styles.fullWidth}>
            <label className={styles.labelGroup}>
              Estimasi Dimensi Produk (P × L × T) (opsional)
            </label>
            <div className={styles.dimensionRow}>
              <Input placeholder="Panjang" type="number" />
              <span>×</span>
              <Input placeholder="Lebar" type="number" />
              <span>×</span>
              <Input placeholder="Tinggi" type="number" />
              <Dropdown
                options={[
                  { value: 'cm', label: 'cm' },
                  { value: 'mm', label: 'mm' },
                ]}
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
          <Input label="Deadline Kebutuhan" type="date" />
          <Dropdown
            label="Tingkat Urgensi"
            options={[
              { value: 'normal', label: 'Normal' },
              { value: 'high', label: 'Tinggi' },
            ]}
          />
          <div>
            <Dropdown
              label="Estimasi Budget"
              options={[{ value: '50m', label: '< 50 juta' }]}
            />
          </div>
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
              placeholder="-- Pilih metode --"
              options={[
                { value: 'online', label: 'Online Meeting' },
                { value: 'offline', label: 'Tatap Muka' },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Footer Buttons */}
      <div className={styles.actionRow}>
        <Button variant="outlineYellowDarkText" type="button" onClick={onBack}>
          <ArrowLeft size={16} /> Kembali
        </Button>
        <Button variant="yellowDarkText" type="submit">
          <Check size={16} /> Kirim Permintaan Konsultasi
        </Button>
      </div>
    </form>
  );
}
