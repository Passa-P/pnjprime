import { useEffect, useState } from 'react';
import { CgTag } from 'react-icons/cg';
import { PiMoneyWavy } from 'react-icons/pi';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Textarea from '@/components/ui/Textarea/Textarea';
import Switch from '@/components/ui/Switch/Switch';
import apiClient from '@/lib/apiClient';
import { formatRupiah } from '@/utils/formatters';
import usePajakOptions from '@/hooks/usePajakOptions';

import styles from './JasaForm.module.css';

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

export default function JasaForm({
  jasaForm,
  setJasaForm,
  variant = 'default',
  showPajak = false,
}) {
  const isView = variant === 'view';
  const pajakOptions = usePajakOptions(showPajak);
  const [jenisJasaOptions, setJenisJasaOptions] = useState([
    { value: '', label: 'Memuat jenis jasa...' },
  ]);

  useEffect(() => {
    let mounted = true;

    apiClient
      .get('/jenis-jasa')
      .then((res) => {
        if (!mounted) return;

        // Respons backend: { success, message, data: [{ id_jenis_jasa, nama_jenis_jasa, ... }] }
        const list = res.data?.data ?? [];

        setJenisJasaOptions([
          { value: '', label: 'Pilih Jenis Jasa' },
          ...list.map((j) => ({
            value: String(j.id_jenis_jasa),
            label: j.nama_jenis_jasa,
          })),
        ]);
      })
      .catch(() => {
        if (mounted) {
          setJenisJasaOptions([
            { value: '', label: 'Gagal memuat jenis jasa' },
          ]);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className={styles.formColumn}>
      <div className={styles.sectionSubTitle}>
        <CgTag size={20} color="var(--color-secondary)" />
        <span>Identitas & Informasi Pengujian jasa</span>
      </div>

      <div className={styles.twoColumnRow}>
        <Input
          label="Nama pelayanan jasa"
          placeholder="Masukkan nama pelayanan jasa"
          value={jasaForm.name}
          variant={variant}
          disabled={isView}
          required
          onChange={(e) =>
            setJasaForm({ ...jasaForm, name: e.target.value })
          }
        />
        <Dropdown
          label="Jenis Jasa"
          value={jasaForm.typeId}                              // ← typeId
          options={jenisJasaOptions}                           // ← dari API
          variant={variant}
          disabled={isView}
          onChange={(val) => setJasaForm({ ...jasaForm, typeId: val })}  // ← typeId
        />
      </div>

      <div className={styles.twoColumnRow}>
        <Dropdown
          label="Prodi / Jurusan"
          value={jasaForm.department}
          options={departmentOptions}
          variant={variant}
          disabled={isView}
          onChange={(val) =>
            setJasaForm({ ...jasaForm, department: val })
          }
        />
        <Switch
          label="Status"
          checked={jasaForm.isActive}
          variant={variant}
          disabled={isView}
          onChange={(val) => setJasaForm({ ...jasaForm, isActive: val })}
        />
      </div>

      <Textarea
        label="Deskripsi"
        placeholder="Tulis Deskripsi Tentang Produk"
        value={jasaForm.description}
        variant={variant}
        disabled={isView}
        onChange={(e) =>
          setJasaForm({ ...jasaForm, description: e.target.value })
        }
      />

      {/* <div className={styles.sectionSubTitle} style={{ marginTop: 12 }}>
        <PiMoneyWavy size={20} color="var(--color-secondary)" />
        <div>
          <span>Tarif Pelayanan Jasa</span>
          <p className={styles.subtext}>Atur tarif dasar Pelayan Jasa</p>
        </div>
      </div> */}

      {/* <Input
        label="Tarif Dasar"
        placeholder="Rp xxx.xxx"
        value={formatRupiah(jasaForm.baseRate)}
        variant={variant}
        disabled={isView}
        onChange={(e) =>
          setJasaForm({
            ...jasaForm,
            baseRate: e.target.value.replace(/\D/g, ''),
          })
        }
      />

      {showPajak && (
        <Dropdown
          label="Pajak"
          value={jasaForm.idPajak || ''}
          options={pajakOptions}
          variant={variant}
          disabled={isView}
          onChange={(val) => setJasaForm({ ...jasaForm, idPajak: val })}
        />
      )} */}
    </div>
  );
}