import { CgTag } from 'react-icons/cg';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Textarea from '@/components/ui/Textarea/Textarea';

import styles from './RuanganIdentityForm.module.css';

const buildingOptions = [
  { value: '', label: 'Pilih Gedung / Lokasi' },
  { value: 'gedung_a', label: 'Gedung A' },
  { value: 'gedung_b', label: 'Gedung B' },
  { value: 'gedung_c', label: 'Gedung C' },
  { value: 'gedung_d', label: 'Gedung D' },
  { value: 'gedung_e', label: 'Gedung E' },
  { value: 'gedung_f', label: 'Gedung F' },
  { value: 'gedung_g', label: 'Gedung G' },
  { value: 'gedung_h', label: 'Gedung H' },
  { value: 'gedung_j', label: 'Gedung J' },
];

const ruanganTypeOptions = [
  { value: '', label: 'Pilih Jenis Ruangan' },
  { value: 'meeting_room', label: 'Ruang Rapat' },
  { value: 'classroom', label: 'Ruang Kelas' },
  { value: 'laboratory', label: 'Laboratorium' },
  { value: 'auditorium', label: 'Auditorium' },
  { value: 'seminar_room', label: 'Ruang Seminar' },
  { value: 'conference_room', label: 'Ruang Konferensi' },
  { value: 'workshop', label: 'Ruang Workshop' },
  { value: 'multipurpose', label: 'Ruang Serbaguna' },
];

const ruanganLayoutOptions = [
  { value: '', label: 'Pilih Format Penataan' },
  { value: 'theater', label: 'Theater' },
  { value: 'classroom', label: 'Classroom' },
  { value: 'u_shape', label: 'U-Shape' },
  { value: 'boardroom', label: 'Boardroom' },
  { value: 'round_table', label: 'Round Table' },
  { value: 'hollow_square', label: 'Hollow Square' },
  { value: 'standing', label: 'Standing / Cocktail' },
];

export default function RuanganIdentityForm({
  ruanganForm,
  setRuanganForm,
  onRandomizeCode,
  variant = 'default',
}) {
  const isEdit = variant === 'edit';
  const isView = variant === 'view';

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
          value={ruanganForm.name}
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
          value={ruanganForm.code}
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
          variant={variant}
          disabled={isView}
          onChange={(val) => setRuanganForm({ ...ruanganForm, location: val })}
        />
        <Dropdown
          label="Jenis / Tipe Ruangan"
          value={ruanganForm.type}
          options={ruanganTypeOptions}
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
          variant={variant}
          disabled={isView}
          onChange={(val) => setRuanganForm({ ...ruanganForm, layout: val })}
        />
        <Input
          type="number"
          label="Kapasitas ruangan"
          value={ruanganForm.capacity}
          rightIcon={<span style={{ fontSize: 12 }}>org</span>}
          variant={variant}
          disabled={isView}
          onChange={(e) =>
            setRuanganForm({ ...ruanganForm, capacity: e.target.value })
          }
        />
      </div>

      <Textarea
        label="Deskripsi"
        placeholder="Tulis Deskripsi Tentang Ruangan"
        value={ruanganForm.description}
        variant={variant}
        disabled={isView}
        onChange={(e) =>
          setRuanganForm({ ...ruanganForm, description: e.target.value })
        }
      />
    </div>
  );
}
