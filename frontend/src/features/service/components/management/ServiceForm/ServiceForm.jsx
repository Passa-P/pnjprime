import { CgTag } from 'react-icons/cg';
import { PiMoneyWavy } from 'react-icons/pi';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Textarea from '@/components/ui/Textarea/Textarea';
import Switch from '@/components/ui/Switch/Switch';
import { formatRupiah } from '@/utils/formatters';

import styles from './ServiceForm.module.css';

const serviceTypeOptions = [
  { value: '', label: 'Pilih Jenis Jasa' },
  { value: 'pengujian', label: 'Pengujian Bahan' },
  { value: 'kalibrasi', label: 'Kalibrasi Alat' },
  { value: 'konsultasi', label: 'Konsultasi Teknik' },
];

const departmentOptions = [
  { value: '', label: 'Pilih Jurusan' },
  { value: 'teknik_sipil', label: 'Teknik Sipil' },
  { value: 'teknik_mesin', label: 'Teknik Mesin' },
  { value: 'teknik_elektro', label: 'Teknik Elektro' },
  {
    value: 'teknik_informatika_komputer',
    label: 'Teknik Informatika dan Komputer',
  },
  {
    value: 'teknik_grafika_penerbitan',
    label: 'Teknik Grafika dan Penerbitan',
  },
  { value: 'akuntansi', label: 'Akuntansi' },
  { value: 'administrasi_niaga', label: 'Administrasi Niaga' },
];

export default function ServiceForm({
  serviceForm,
  setServiceForm,
  variant = 'default',
}) {
  return (
    <div className={styles.formColumn}>
      <div className={styles.sectionSubTitle}>
        <CgTag size={20} color="var(--color-secondary)" />
        <span>Identitas & Informasi Pengujian jasa</span>
      </div>

      <div className={styles.twoColumnRow}>
        <Input
          label="Nama pelayanan jasa"
          placeholder="Masukkan nama lengkap produk"
          value={serviceForm.name}
          variant={variant}
          onChange={(e) =>
            setServiceForm({ ...serviceForm, name: e.target.value })
          }
        />
        <Dropdown
          label="Jenis Jasa"
          value={serviceForm.type}
          options={serviceTypeOptions}
          variant={variant}
          onChange={(val) => setServiceForm({ ...serviceForm, type: val })}
        />
      </div>

      <div className={styles.twoColumnRow}>
        <Dropdown
          label="Prodi / Jurusan"
          value={serviceForm.department}
          options={departmentOptions}
          variant={variant}
          onChange={(val) =>
            setServiceForm({ ...serviceForm, department: val })
          }
        />
        <Switch
          label="Status"
          checked={serviceForm.isActive}
          variant={variant}
          onChange={(val) => setServiceForm({ ...serviceForm, isActive: val })}
        />
      </div>

      <Textarea
        label="Deskripsi"
        placeholder="Tulis Deskripsi Tentang Produk"
        value={serviceForm.description}
        variant={variant}
        onChange={(e) =>
          setServiceForm({ ...serviceForm, description: e.target.value })
        }
      />

      <div className={styles.sectionSubTitle} style={{ marginTop: 12 }}>
        <PiMoneyWavy size={20} color="var(--color-secondary)" />
        <div>
          <span>Tarif Pelayanan Jasa</span>
          <p className={styles.subtext}>Atur tarif dasar Pelayan Jasa</p>
        </div>
      </div>

      <Input
        label="Tarif Dasar"
        placeholder="Rp xxx.xxx"
        value={formatRupiah(serviceForm.baseRate)}
        variant={variant}
        onChange={(e) =>
          setServiceForm({
            ...serviceForm,
            baseRate: e.target.value.replace(/\D/g, ''),
          })
        }
      />
    </div>
  );
}
