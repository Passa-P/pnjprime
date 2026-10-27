import { CgTag } from 'react-icons/cg';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Textarea from '@/components/ui/Textarea/Textarea';
import Tabs from '@/components/ui/Tabs/Tabs';

import styles from './ProdukIdentityForm.module.css';

const tabItems = [
  { id: 'desc', label: 'Deskripsi' },
  { id: 'spec', label: 'Spesifikasi' },
];

const produkTypeOptions = [
  { value: '', label: 'Pilih Jenis Produk' },
  { value: 'alat', label: 'Alat dan Peralatan' },
  { value: 'elektronik', label: 'Elektronik' },
  { value: 'mesin', label: 'Mesin dan Teknologi' },
  { value: 'material', label: 'Material dan Bahan' },
  { value: 'prototipe', label: 'Prototipe dan Hasil Inovasi' },
  { value: 'lainnya', label: 'Lainnya' },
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

const produkStatusOptions = [
  { value: 'ready', label: 'Ready Stok' },
  { value: 'po', label: 'Pre-Order (PO)' },
];

export default function ProdukIdentityForm({
  produkForm,
  setProdukForm,
  activeTab,
  setActiveTab,
  onRandomizeSku,
  variant = 'default',
}) {
  const isEdit = variant === 'edit';
  const isView = variant === 'view';

  return (
    <div className={styles.formColumn}>
      <div className={styles.sectionSubTitle}>
        <CgTag size={20} color="var(--color-secondary)" />
        <span>Identitas & Pengelompokan Produk</span>
      </div>

      {/* 1. Kategori Produk Radio Selection */}
      <div className={styles.categorySection}>
        <span className={styles.categoryLabel}>Kategori Produk</span>
        {isView ? (
          <span className={`${styles.radioText} ${styles.viewCategoryText}`}>
            {produkForm.category === 'featured'
              ? 'Produk Unggulan'
              : 'Produk Pengujian (Disewakan)'}
          </span>
        ) : (
          <div className={styles.radioGroup}>
            <label className={styles.radioOption}>
              <input
                type="radio"
                name="produkCategory"
                value="featured"
                disabled={isView}
                checked={produkForm.category === 'featured'}
                onChange={() =>
                  setProdukForm((prev) => ({ ...prev, category: 'featured' }))
                }
              />
              <span className={styles.customRadio} />
              <span className={styles.radioText}>Produk Unggulan</span>
            </label>

            <label className={styles.radioOption}>
              <input
                type="radio"
                name="produkCategory"
                value="testing"
                disabled={isView}
                checked={produkForm.category === 'testing'}
                onChange={() =>
                  setProdukForm((prev) => ({ ...prev, category: 'testing' }))
                }
              />
              <span className={styles.customRadio} />
              <span className={styles.radioText}>
                Produk Pengujian (Disewakan)
              </span>
            </label>
          </div>
        )}
      </div>

      {/* 2. Nama & SKU Produk */}
      <div className={styles.twoColumnRow}>
        <Input
          label="Nama lengkap produk"
          placeholder="Masukkan nama lengkap produk"
          value={produkForm.name}
          variant={variant}
          disabled={isView}
          onChange={(e) =>
            setProdukForm({ ...produkForm, name: e.target.value })
          }
        />
        <Input
          label="Kode SKU produk"
          labelAction={
            !isEdit && !isView ? (
              <span onClick={onRandomizeSku}>Acak SKU</span>
            ) : null
          }
          value={produkForm.sku}
          disabled={isEdit || isView}
          variant={variant}
          onChange={(e) =>
            setProdukForm({ ...produkForm, sku: e.target.value })
          }
        />
      </div>

      {/* 3. Jenis & Jurusan */}
      <div className={styles.twoColumnRow}>
        <Dropdown
          label="Jenis Produk"
          value={produkForm.type}
          options={produkTypeOptions}
          variant={variant}
          disabled={isView}
          onChange={(val) => setProdukForm({ ...produkForm, type: val })}
        />
        <Dropdown
          label="Prodi / Jurusan"
          value={produkForm.department}
          options={departmentOptions}
          variant={variant}
          disabled={isView}
          onChange={(val) => setProdukForm({ ...produkForm, department: val })}
        />
      </div>

      {/* 4. Status Produk & Durasi PO */}
      {produkForm.category === 'featured' && (
        <div className={styles.twoColumnRow}>
          <Dropdown
            label="Status Produk"
            value={produkForm.status || 'ready'}
            options={produkStatusOptions}
            variant={variant}
            disabled={isView}
            onChange={(val) => setProdukForm({ ...produkForm, status: val })}
          />
          <Input
            label="Durasi PO (Jika Produk PO)"
            placeholder="7 Hari"
            type="number"
            value={produkForm.poDuration || ''}
            variant={variant}
            disabled={isView}
            onChange={(e) =>
              setProdukForm({ ...produkForm, poDuration: e.target.value })
            }
          />
        </div>
      )}

      {/* 5. Tabs & Textarea */}
      <div>
        <Tabs items={tabItems} activeTab={activeTab} onChange={setActiveTab} />

        <Textarea
          placeholder={
            activeTab === 'desc'
              ? 'Tulis Deskripsi Tentang Produk'
              : 'Tulis Spesifikasi Produk'
          }
          value={
            activeTab === 'desc'
              ? produkForm.description
              : produkForm.specification
          }
          variant={variant}
          disabled={isView}
          onChange={(e) =>
            setProdukForm({
              ...produkForm,
              [activeTab === 'desc' ? 'description' : 'specification']:
                e.target.value,
            })
          }
        />
      </div>
    </div>
  );
}
