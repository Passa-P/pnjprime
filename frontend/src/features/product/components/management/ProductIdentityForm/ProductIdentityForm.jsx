import { CgTag } from 'react-icons/cg';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import Textarea from '@/components/ui/Textarea/Textarea';
import Tabs from '@/components/ui/Tabs/Tabs';

import styles from './ProductIdentityForm.module.css';

const tabItems = [
  { id: 'desc', label: 'Deskripsi' },
  { id: 'spec', label: 'Spesifikasi' },
];

const productTypeOptions = [
  { value: '', label: 'Pilih Jenis Produk' },
  { value: 'sale', label: 'Produk Dijual' },
  { value: 'rental', label: 'Produk Disewakan' },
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

export default function ProductIdentityForm({
  productForm,
  setProductForm,
  activeTab,
  setActiveTab,
  onRandomizeSku,
  variant = 'default',
}) {
  const isEdit = variant === 'edit';

  return (
    <div className={styles.formColumn}>
      <div className={styles.sectionSubTitle}>
        <CgTag size={20} color="var(--color-secondary)" />
        <span>Identitas & Pengelompokan Produk</span>
      </div>

      <div className={styles.twoColumnRow}>
        <Input
          label="Nama lengkap produk"
          placeholder="Masukkan nama lengkap produk"
          value={productForm.name}
          variant={variant}
          onChange={(e) =>
            setProductForm({ ...productForm, name: e.target.value })
          }
        />
        <Input
          label="Kode SKU produk"
          labelAction={
            !isEdit ? <span onClick={onRandomizeSku}>Acak SKU</span> : null
          }
          value={productForm.sku}
          disabled={isEdit}
          variant={variant}
          onChange={(e) =>
            setProductForm({ ...productForm, sku: e.target.value })
          }
        />
      </div>

      <div className={styles.twoColumnRow}>
        <Dropdown
          label="Jenis Produk"
          value={productForm.type}
          options={productTypeOptions}
          variant={variant}
          onChange={(val) => setProductForm({ ...productForm, type: val })}
        />
        <Dropdown
          label="Prodi / Jurusan"
          value={productForm.department}
          options={departmentOptions}
          variant={variant}
          onChange={(val) =>
            setProductForm({ ...productForm, department: val })
          }
        />
      </div>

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
              ? productForm.description
              : productForm.specification
          }
          variant={variant}
          onChange={(e) =>
            setProductForm({
              ...productForm,
              [activeTab === 'desc' ? 'description' : 'specification']:
                e.target.value,
            })
          }
        />
      </div>
    </div>
  );
}
