import { CgTag } from 'react-icons/cg';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Textarea from '@/components/ui/Textarea/Textarea';

import styles from './RoomIdentityForm.module.css';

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

const roomTypeOptions = [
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

const roomLayoutOptions = [
  { value: '', label: 'Pilih Format Penataan' },
  { value: 'theater', label: 'Theater' },
  { value: 'classroom', label: 'Classroom' },
  { value: 'u_shape', label: 'U-Shape' },
  { value: 'boardroom', label: 'Boardroom' },
  { value: 'round_table', label: 'Round Table' },
  { value: 'hollow_square', label: 'Hollow Square' },
  { value: 'standing', label: 'Standing / Cocktail' },
];

export default function RoomIdentityForm({
  roomForm,
  setRoomForm,
  onRandomizeCode,
  variant = 'default',
}) {
  const isEdit = variant === 'edit';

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
          value={roomForm.name}
          variant={variant}
          onChange={(e) => setRoomForm({ ...roomForm, name: e.target.value })}
        />
        <Input
          label="Kode Ruangan"
          labelAction={
            !isEdit && <span onClick={onRandomizeCode}>Acak Kode</span>
          }
          value={roomForm.code}
          disabled={isEdit}
          variant={variant}
          onChange={(e) => setRoomForm({ ...roomForm, code: e.target.value })}
        />
      </div>

      <div className={styles.twoColumnRow}>
        <Dropdown
          label="Gedung / Lokasi"
          value={roomForm.location}
          options={buildingOptions}
          variant={variant}
          onChange={(val) => setRoomForm({ ...roomForm, location: val })}
        />
        <Dropdown
          label="Jenis / Tipe Ruangan"
          value={roomForm.type}
          options={roomTypeOptions}
          variant={variant}
          onChange={(val) => setRoomForm({ ...roomForm, type: val })}
        />
      </div>

      <div className={styles.twoColumnRow}>
        <Dropdown
          label="Format penataan ruangan"
          value={roomForm.layout}
          options={roomLayoutOptions}
          variant={variant}
          onChange={(val) => setRoomForm({ ...roomForm, layout: val })}
        />
        <Input
          type="number"
          label="Kapasitas ruangan"
          value={roomForm.capacity}
          rightIcon={<span style={{ fontSize: 12 }}>org</span>}
          variant={variant}
          onChange={(e) =>
            setRoomForm({ ...roomForm, capacity: e.target.value })
          }
        />
      </div>

      <Textarea
        label="Deskripsi"
        placeholder="Tulis Deskripsi Tentang Ruangan"
        value={roomForm.description}
        variant={variant}
        onChange={(e) =>
          setRoomForm({ ...roomForm, description: e.target.value })
        }
      />
    </div>
  );
}
