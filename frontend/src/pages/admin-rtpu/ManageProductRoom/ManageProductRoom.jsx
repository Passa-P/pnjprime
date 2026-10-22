import { useState } from 'react';
import { Package, Building2, Send, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { generateSku, generateRoomCode } from '@/utils/generators/generateCode';

import RadioCard from '@/components/ui/RadioCard/RadioCard';
import Button from '@/components/ui/Button/Button';
import MultiImageUploader from '@/components/ui/MultiImageUploader/MultiImageUploader';

import ProductIdentityForm from '@/features/product/components/management/ProductIdentityForm/ProductIdentityForm';
import ProductPricingForm from '@/features/product/components/management/ProductPricingForm/ProductPricingForm';
import RoomIdentityForm from '@/features/room/components/management/RoomIdentityForm/RoomIdentityForm';
import RoomPricingForm from '@/features/room/components/management/RoomPricingForm/RoomPricingForm';

import styles from './ManageProductRoom.module.css';

const offeringTypeOptions = [
  {
    value: 'product',
    icon: Package,
    title: 'Tambah Produk',
    subtitle: 'Tambah Produk yang ingin Dijual / Disewakan',
  },
  {
    value: 'room',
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

export default function ManageProductRoom() {
  const navigate = useNavigate();
  const [offeringType, setOfferingType] = useState('product');
  const [images, setImages] = useState([]);
  const [activeTab, setActiveTab] = useState('desc');

  const [productForm, setProductForm] = useState({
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

  const [roomForm, setRoomForm] = useState({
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
    setProductForm((prev) => ({ ...prev, sku: generateSku() }));
  };

  const handleRandomizeRoomCode = () => {
    setRoomForm((prev) => ({ ...prev, code: generateRoomCode() }));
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
            {offeringType === 'product'
              ? 'Tambah Produk (Katalog)'
              : 'Tambah Ruangan'}
          </h2>
          <p>Lengkapi rincian komoditas, rincian stok, harga jual</p>
        </div>

        <RadioCard
          name="offeringTypeSelect"
          variant="secondary"
          columns={2}
          options={offeringTypeOptions}
          selectedValue={offeringType}
          onChange={setOfferingType}
        />

        <div className={styles.mainGrid}>
          <MultiImageUploader
            images={images}
            onChange={setImages}
            label={
              offeringType === 'product'
                ? 'Upload Foto Produk & Video'
                : 'Upload Foto Ruangan & Video'
            }
          />

          {offeringType === 'product' ? (
            <ProductIdentityForm
              productForm={productForm}
              setProductForm={setProductForm}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onRandomizeSku={handleRandomizeSku}
            />
          ) : (
            <RoomIdentityForm
              roomForm={roomForm}
              setRoomForm={setRoomForm}
              onRandomizeCode={handleRandomizeRoomCode}
            />
          )}
        </div>
      </div>

      <div className={styles.cardContainer}>
        {offeringType === 'product' ? (
          <ProductPricingForm
            productForm={productForm}
            setProductForm={setProductForm}
          />
        ) : (
          <RoomPricingForm
            roomForm={roomForm}
            setRoomForm={setRoomForm}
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
          {offeringType === 'product'
            ? 'Simpan & Terbitkan Produk'
            : 'Simpan & Terbitkan Ruangan'}
        </Button>
      </div>
    </div>
  );
}
