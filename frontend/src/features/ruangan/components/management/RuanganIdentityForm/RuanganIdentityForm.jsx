import { CgTag } from 'react-icons/cg';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Textarea from '@/components/ui/Textarea/Textarea';
import { useEffect, useState } from 'react';
import apiClient from '@/lib/apiClient';

import styles from './RuanganIdentityForm.module.css';

// const buildingOptions = [
//   { value: 'Gedung A', label: 'Gedung A' },
//   { value: 'Gedung B', label: 'Gedung B' },
//   { value: 'Gedung C', label: 'Gedung C' },
//   { value: 'Gedung D', label: 'Gedung D' },
//   { value: 'Gedung E', label: 'Gedung E' },
//   { value: 'Gedung F', label: 'Gedung F' },
//   { value: 'Gedung G', label: 'Gedung G' },
//   { value: 'Gedung H', label: 'Gedung H' },
//   { value: 'Gedung J', label: 'Gedung J' },
// ];

// const ruanganTypeOptions = [
//   { value: 'Ruang Rapat', label: 'Ruang Rapat' },
//   { value: 'Ruang Kelas', label: 'Ruang Kelas' },
//   { value: 'Laboratorium', label: 'Laboratorium' },
//   { value: 'Auditorium', label: 'Auditorium' },
//   { value: 'Ruang Seminar', label: 'Ruang Seminar' },
//   { value: 'Ruang Konferensi', label: 'Ruang Konferensi' },
//   { value: 'Ruang Workshop', label: 'Ruang Workshop' },
//   { value: 'Ruang Serbaguna', label: 'Ruang Serbaguna' },
// ];

// DIKOMEN: belum ada kolom "format penataan" di database
// const ruanganLayoutOptions = [
//   { value: 'Theater', label: 'Theater' },
//   { value: 'Classroom', label: 'Classroom' },
//   { value: 'U-Shape', label: 'U-Shape' },
//   { value: 'Boardroom', label: 'Boardroom' },
//   { value: 'Round Table', label: 'Round Table' },
//   { value: 'Hollow Square', label: 'Hollow Square' },
//   { value: 'Standing / Cocktail', label: 'Standing / Cocktail' },
// ];

// Data lama di database tidak seragam (mis. "gedung_a", "conference_room").
// Kalau nilainya belum ada di opsi, tambahkan supaya dropdown tidak tampil kosong.
const withCurrentValue = (options, current) => {
  if (!current || options.some((o) => o.value === current)) return options;
  return [...options, { value: current, label: current }];
};

export default function RuanganIdentityForm({
  ruanganForm,
  setRuanganForm,
  // eslint-disable-next-line no-unused-vars
  onRandomizeCode,
  variant = 'default',
}) {
  const isView = variant === 'view';

  const [buildingOptions, setBuildingOptions] = useState([]);
  const [ruanganTypeOptions, setRuanganTypeOptions] = useState([]);

  useEffect(() => {
    const toOptions = (res) =>
      (res.data?.data ?? []).map((n) => ({ value: n, label: n }));

    apiClient
      .get('/master/gedung-lokasi')
      .then((res) => setBuildingOptions(toOptions(res)))
      .catch(() => setBuildingOptions([]));
    apiClient
      .get('/master/jenis-tipe-ruangan')
      .then((res) => setRuanganTypeOptions(toOptions(res)))
      .catch(() => setRuanganTypeOptions([]));
  }, []);

  // Hanya angka 0-9
  const handleCapacityChange = (e) => {
    const val = e.target.value.replace(/\D/g, '');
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
          required
          onChange={(e) =>
            setRuanganForm({ ...ruanganForm, name: e.target.value })
          }
        />

        {/* DIKOMEN: belum ada kolom "kode ruangan" di database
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
        */}

        <Input
          type="text"
          inputMode="numeric"
          label="Kapasitas ruangan"
          value={ruanganForm.capacity || ''}
          rightIcon={<span style={{ fontSize: 12 }}>org</span>}
          variant={variant}
          disabled={isView}
          onChange={handleCapacityChange}
        />
      </div>

      <div className={styles.twoColumnRow}>
        <Dropdown
          label="Gedung / Lokasi"
          value={ruanganForm.location}
          options={withCurrentValue(buildingOptions, ruanganForm.location)}
          placeholder="Pilih Gedung / Lokasi"
          variant={variant}
          disabled={isView}
          onChange={(val) => setRuanganForm({ ...ruanganForm, location: val })}
        />
        <Dropdown
          label="Jenis / Tipe Ruangan"
          value={ruanganForm.type}
          options={withCurrentValue(ruanganTypeOptions, ruanganForm.type)}
          placeholder="Pilih Jenis Ruangan"
          variant={variant}
          disabled={isView}
          onChange={(val) => setRuanganForm({ ...ruanganForm, type: val })}
        />
      </div>

      {/* DIKOMEN: belum ada kolom "format penataan" di database
      <Dropdown
        label="Format penataan ruangan"
        value={ruanganForm.layout}
        options={ruanganLayoutOptions}
        placeholder="Pilih Format Penataan Ruangan"
        variant={variant}
        disabled={isView}
        onChange={(val) => setRuanganForm({ ...ruanganForm, layout: val })}
      />
      */}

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