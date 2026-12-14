import { useState, useEffect } from 'react';
import { CgTag } from 'react-icons/cg';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Textarea from '@/components/ui/Textarea/Textarea';
import Tabs from '@/components/ui/Tabs/Tabs';
import apiClient from '@/lib/apiClient';

import styles from './ProdukIdentityForm.module.css';

const tabItems = [
  { id: 'desc', label: 'Deskripsi' },
  { id: 'spec', label: 'Spesifikasi' },
];

const produkStatusOptions = [
  { value: 'Ready Stok', label: 'Ready Stok' },
  { value: 'Pre-Order', label: 'Pre-Order' },
];

export default function ProdukIdentityForm({
  produkForm,
  setProdukForm,
  activeTab,
  setActiveTab,
  onRandomizeSku,
  variant = 'default',
  showUnit = false,
}) {
  const isEdit = variant === 'edit';
  const isView = variant === 'view';

  // STATE UNTUK DATA DINAMIS
  const [jenisProdukList, setJenisProdukList] = useState([]);
  const [jurusanList, setJurusanList] = useState([]);
  const [statusList, setStatusList] = useState(produkStatusOptions);

  // TARIK DATA DARI API SAAT KOMPONEN DIMUAT
  useEffect(() => {
    apiClient
      .get('/master/jenis-produk')
      .then((res) =>
        setJenisProdukList(res.data.data.map((j) => ({ value: j, label: j })))
      )
      .catch((err) => console.error('Gagal memuat jenis produk:', err));
  }, []);

  useEffect(() => {
    if (!showUnit) return;
    apiClient
      .get('/master/jurusan')
      .then((res) =>
        setJurusanList(res.data.data.map((j) => ({ value: j, label: j })))
      )
      .catch((err) => console.error('Gagal memuat jurusan:', err));
  }, [showUnit]);

  useEffect(() => {
    apiClient
      .get('/master/status-produk')
      .then((res) => {
        const options = res.data.data.map((name) => ({
          value: name,
          label: name,
        }));
        if (options.length) setStatusList(options);
      })
      .catch((err) => console.error('Gagal memuat status produk:', err));
  }, []);

  // FUNGSI KHUSUS UNTUK HANYA MENERIMA ANGKA
  const handleNumberInput = (e) => {
    const val = e.target.value;

    if (val === '') {
      setProdukForm({ ...produkForm, poDuration: '' });
      return;
    }

    if (/^\d*$/.test(val)) {
      setProdukForm({ ...produkForm, poDuration: val });
    }
  };

  return (
    <div className={styles.formColumn}>
      <div className={styles.sectionSubTitle}>
        <CgTag size={20} color="var(--color-secondary)" />
        <span>Identitas & Pengelompokan Produk</span>
      </div>

      {/* 1. Kategori Produk */}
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

      {/* 2. Nama & SKU */}
      <div className={styles.twoColumnRow}>
        <Input
          label="Nama lengkap produk"
          placeholder="Masukkan nama lengkap produk"
          value={produkForm.name}
          variant={variant}
          disabled={isView}
          required
          onChange={(e) =>
            setProdukForm({ ...produkForm, name: e.target.value })
          }
        />
        {/* <Input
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
        /> */}
      </div>

      {/* 3. Jenis Produk & Jurusan/Unit (Jurusan/Unit khusus Admin RTPU) */}
      <div className={styles.twoColumnRow}>
        <Dropdown
          label="Jenis Produk"
          value={produkForm.type}
          options={jenisProdukList}
          placeholder="Pilih Jenis Produk"
          variant={variant}
          disabled={isView}
          onChange={(val) => setProdukForm({ ...produkForm, type: val })}
        />
        {showUnit && (
          <Dropdown
            label="Jurusan/Unit"
            value={produkForm.department}
            options={jurusanList}
            placeholder="Pilih Jurusan/Unit"
            variant={variant}
            disabled={isView}
            onChange={(val) =>
              setProdukForm({ ...produkForm, department: val })
            }
          />
        )}
      </div>

      {/* 4. Status Produk & Durasi PO */}
      {produkForm.category === 'featured' && (
        <div className={styles.twoColumnRow}>
          <Dropdown
            label="Status Produk"
            value={produkForm.status || ''}
            options={statusList}
            placeholder="Pilih Status Produk"
            variant={variant}
            disabled={isView}
            onChange={(val) => setProdukForm({ ...produkForm, status: val })}
          />
          <Input
            label="Durasi PO (Jika Produk PO)"
            placeholder="7 Hari"
            type="text"
            inputMode="numeric"
            value={produkForm.poDuration || ''}
            variant={variant}
            disabled={isView}
            onChange={handleNumberInput}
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
