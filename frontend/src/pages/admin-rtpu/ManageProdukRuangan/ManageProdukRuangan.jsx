import { useState } from 'react';
import { Package, Building2, Send, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import {
  generateSku,
  generateRuanganCode,
} from '@/utils/generators/generateCode';

import RadioCard from '@/components/ui/RadioCard/RadioCard';
import Button from '@/components/ui/Button/Button';
import MultiImageUploader from '@/components/ui/MultiImageUploader/MultiImageUploader';

import ProdukIdentityForm from '@/features/produk/components/management/ProdukIdentityForm/ProdukIdentityForm';
import ProdukPricingForm from '@/features/produk/components/management/ProdukPricingForm/ProdukPricingForm';
import RuanganIdentityForm from '@/features/ruangan/components/management/RuanganIdentityForm/RuanganIdentityForm';
import RuanganPricingForm from '@/features/ruangan/components/management/RuanganPricingForm/RuanganPricingForm';

import styles from './ManageProdukRuangan.module.css';

const layananTypeOptions = [
  {
    value: 'produk',
    icon: Package,
    title: 'Tambah Produk',
    subtitle: 'Tambah Produk yang ingin Dijual / Disewakan',
  },
  {
    value: 'ruangan',
    icon: Building2,
    title: 'Tambah Ruangan',
    subtitle: 'Tambah Ruangan Baru',
  },
];

const initialFacilities = [
  { id: 1, name: 'Monitor', price: '', qty: 1, checked: true },
  { id: 2, name: 'Proyektor & Layar', price: '', qty: 1, checked: true },
  {
    id: 3,
    name: 'Sistem Audio (Mic & Speaker)',
    price: '',
    qty: 1,
    checked: true,
  },
  { id: 4, name: 'Tim Teknisi', price: '', qty: 1, checked: true },
  { id: 5, name: 'Snack', price: '', qty: 1, checked: true },
];

export default function ManageProdukRuangan() {
  const navigate = useNavigate();
  const [layananType, setLayananType] = useState('produk');
  const [images, setImages] = useState([]);
  const [activeTab, setActiveTab] = useState('desc');

  const [produkForm, setProdukForm] = useState({
    name: '',
    sku: 'SKU-9523',
    type: '',
    department: '',
    description: '',
    specification: '',
    sellPrice: '',
    cogs: '',
    stock: '50',
    alertStock: '5',
    rentPrice: '',
    rentDuration: '',
  });

  const [ruanganForm, setRuanganForm] = useState({
    name: '',
    code: 'ROOM-1312',
    location: '',
    type: '',
    layout: '',
    capacity: '10',
    description: '',
    publicRate: '',
    internalRate: '',
    duration: '',
  });

  const [facilities, setFacilities] = useState(initialFacilities);

  const handleRandomizeSku = () => {
    setProdukForm((prev) => ({ ...prev, sku: generateSku() }));
  };

  const handleRandomizeRuanganCode = () => {
    setRuanganForm((prev) => ({ ...prev, code: generateRuanganCode() }));
  };

  const handleAddFacility = () => {
    const newId = Date.now();
    setFacilities((prev) => [
      ...prev,
      { id: newId, name: '', price: '', qty: 1, checked: true },
    ]);
  };

  const handleRemoveFacility = (id) => {
    setFacilities((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className={styles.container}>
      <div className={styles.cardContainer}>
        <div className={styles.sectionHeader}>
          <h2>
            {layananType === 'produk'
              ? 'Tambah Produk (Katalog)'
              : 'Tambah Ruangan'}
          </h2>
          <p>Lengkapi rincian komoditas, rincian stok, harga jual</p>
        </div>

        <RadioCard
          name="layananTypeSelect"
          variant="secondary"
          columns={2}
          options={layananTypeOptions}
          selectedValue={layananType}
          onChange={setLayananType}
        />

        <div className={styles.mainGrid}>
          <MultiImageUploader
            images={images}
            onChange={setImages}
            label={
              layananType === 'produk'
                ? 'Upload Foto Produk & Video'
                : 'Upload Foto Ruangan & Video'
            }
          />

          {layananType === 'produk' ? (
            <ProdukIdentityForm
              produkForm={produkForm}
              setProdukForm={setProdukForm}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onRandomizeSku={handleRandomizeSku}
            />
          ) : (
            <RuanganIdentityForm
              ruanganForm={ruanganForm}
              setRuanganForm={setRuanganForm}
              onRandomizeCode={handleRandomizeRuanganCode}
            />
          )}
        </div>
      </div>

      <div className={styles.cardContainer}>
        {layananType === 'produk' ? (
          <ProdukPricingForm
            produkForm={produkForm}
            setProdukForm={setProdukForm}
          />
        ) : (
          <RuanganPricingForm
            ruanganForm={ruanganForm}
            setRuanganForm={setRuanganForm}
            facilities={facilities}
            setFacilities={setFacilities}
            onAddFacility={handleAddFacility}
            onRemoveFacility={handleRemoveFacility}
          />
        )}
      </div>

      <div className={styles.actionRow}>
        <Button variant="outlineYellowDarkText" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} />
          Kembali
        </Button>
        <Button variant="yellowDarkText">
          <Send size={16} />
          {layananType === 'produk'
            ? 'Simpan & Terbitkan Produk'
            : 'Simpan & Terbitkan Ruangan'}
        </Button>
      </div>
    </div>
  );
}
