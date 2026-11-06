import { CgTag } from 'react-icons/cg';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Textarea from '@/components/ui/Textarea/Textarea';

import styles from './RuanganIdentityForm.module.css';

const buildingOptions = [
  { value: 'Gedung A', label: 'Gedung A' },
  { value: 'Gedung B', label: 'Gedung B' },
  { value: 'Gedung C', label: 'Gedung C' },
  { value: 'Gedung D', label: 'Gedung D' },
  { value: 'Gedung E', label: 'Gedung E' },
  { value: 'Gedung F', label: 'Gedung F' },
  { value: 'Gedung G', label: 'Gedung G' },
  { value: 'Gedung H', label: 'Gedung H' },
  { value: 'Gedung J', label: 'Gedung J' },
];

const ruanganTypeOptions = [
  { value: 'Ruang Rapat', label: 'Ruang Rapat' },
  { value: 'Ruang Kelas', label: 'Ruang Kelas' },
  { value: 'Laboratorium', label: 'Laboratorium' },
  { value: 'Auditorium', label: 'Auditorium' },
  { value: 'Ruang Seminar', label: 'Ruang Seminar' },
  { value: 'Ruang Konferensi', label: 'Ruang Konferensi' },
  { value: 'Ruang Workshop', label: 'Ruang Workshop' },
  { value: 'Ruang Serbaguna', label: 'Ruang Serbaguna' },
];

const ruanganLayoutOptions = [
  { value: 'Theater', label: 'Theater' },
  { value: 'Classroom', label: 'Classroom' },
  { value: 'U-Shape', label: 'U-Shape' },
  { value: 'Boardroom', label: 'Boardroom' },
  { value: 'Round Table', label: 'Round Table' },
  { value: 'Hollow Square', label: 'Hollow Square' },
  { value: 'Standing / Cocktail', label: 'Standing / Cocktail' },
];

export default function RuanganIdentityForm({
  ruanganForm,
  setRuanganForm,
  onRandomizeCode,
  variant = 'default',
}) {
  const isEdit = variant === 'edit';
  const isView = variant === 'view';

  // 👇 HELPER: Membersihkan karakter selain angka 👇
  const handleCapacityChange = (e) => {
    const val = e.target.value.replace(/\D/g, ''); // Hanya angka 0-9
    setRuanganForm({ ...ruanganForm, capacity: val });
  };

  return (
    <div className={styles.formColumn}>
      <div className={styles.sectionSubTitle}>
        <CgTag size={20} color="var(--color-secondary)" />
        <span>Identitas & Lokasi Ruangan</span>
      </div>

      <div className={styles.twoColumnRow}>
        <Input
          label="Nama lengkap Ruangan"
          placeholder="Masukkan nama Ruangan"
          value={ruanganForm.name || ''}
          variant={variant}
          disabled={isView}
          onChange={(e) =>
            setRuanganForm({ ...ruanganForm, name: e.target.value })
          }
        />
        <Input
          label="Kode Ruangan"
          labelAction={
            !isEdit && !isView ? (
              <span onClick={onRandomizeCode}>Acak Kode</span>
            ) : null
          }
          value={ruanganForm.code || ''}
          disabled={isEdit || isView}
          variant={variant}
          onChange={(e) =>
            setRuanganForm({ ...ruanganForm, code: e.target.value })
          }
        />
      </div>

      <div className={styles.twoColumnRow}>
        <Dropdown
          label="Gedung / Lokasi"
          value={ruanganForm.location}
          options={buildingOptions}
          placeholder="Pilih Gedung / Lokasi"
          variant={variant}
          disabled={isView}
          onChange={(val) => setRuanganForm({ ...ruanganForm, location: val })}
        />
        <Dropdown
          label="Jenis / Tipe Ruangan"
          value={ruanganForm.type}
          options={ruanganTypeOptions}
          placeholder="Pilih Jenis Ruangan"
          variant={variant}
          disabled={isView}
          onChange={(val) => setRuanganForm({ ...ruanganForm, type: val })}
        />
      </div>

      <div className={styles.twoColumnRow}>
        <Dropdown
          label="Format penataan ruangan"
          value={ruanganForm.layout}
          options={ruanganLayoutOptions}
          placeholder="Pilih Format Penataan Ruangan"
          variant={variant}
          disabled={isView}
          onChange={(val) => setRuanganForm({ ...ruanganForm, layout: val })}
        />
        
        {/* 👇 INPUT KAPASITAS (DIPERBAIKI) 👇 */}
        <Input
          type="text" // 👈 Ubah ke text
          inputMode="numeric" // 👈 Keyboard angka
          label="Kapasitas ruangan"
          value={ruanganForm.capacity || ''}
          rightIcon={<span style={{ fontSize: 12 }}>org</span>}
          variant={variant}
          disabled={isView}
          onChange={handleCapacityChange} // 👈 Gunakan helper
        />
      </div>

      <Textarea
        label="Deskripsi"
        placeholder="Tulis Deskripsi Tentang Ruangan"
        value={ruanganForm.description || ''}
        variant={variant}
        disabled={isView}
        onChange={(e) =>
          setRuanganForm({ ...ruanganForm, description: e.target.value })
        }
      />
    </div>
  );
}