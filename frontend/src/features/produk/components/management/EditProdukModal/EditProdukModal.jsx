import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Send, ArrowLeft, Edit3, X } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import MultiImageUploader from '@/components/ui/MultiImageUploader/MultiImageUploader';
import ProdukIdentityForm from '@/features/produk/components/management/ProdukIdentityForm/ProdukIdentityForm';
import ProdukPricingForm from '@/features/produk/components/management/ProdukPricingForm/ProdukPricingForm';
import initialEditProdukData from '@/features/produk/data/editProdukDetail';

import styles from './EditProdukModal.module.css';

export default function EditProdukModal({ onClose, onSave }) {
  const [images, setImages] = useState([]);
  const [activeTab, setActiveTab] = useState('desc');

  const [produkForm, setProdukForm] = useState({
    category: '',
    name: '',
    sku: '',
    type: '',
    department: '',
    poDuration: '',
    description: '',
    specification: '',
    sellPrice: '',
    cogs: '',
    stock: '',
    alertStock: '',
    rentPrice: '',
    rentDuration: '',
  });

  useEffect(() => {
    setProdukForm({
      category: initialEditProdukData.category,
      name: initialEditProdukData.name,
      sku: initialEditProdukData.sku,
      type: initialEditProdukData.type,
      department: initialEditProdukData.department,
      poDuration: initialEditProdukData.poDuration,
      description: initialEditProdukData.description,
      specification: initialEditProdukData.specification,
      sellPrice: initialEditProdukData.sellPrice,
      cogs: initialEditProdukData.cogs,
      stock: initialEditProdukData.stock,
      alertStock: initialEditProdukData.alertStock,
      rentPrice: initialEditProdukData.rentPrice,
      rentDuration: initialEditProdukData.rentDuration,
    });

    setImages(initialEditProdukData.images);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave?.({
      ...produkForm,
      images,
    });
    onClose?.();
  };

  // Bungkus JSX modal dengan createPortal ke document.body
  return createPortal(
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          title="Tutup Modal"
        >
          <X size={20} />
        </button>

        <div className={styles.container}>
          <div className={styles.cardContainer}>
            <div className={styles.sectionHeader}>
              <div className={styles.titleRow}>
                <h2>Edit Produk (Katalog)</h2>
                <Edit3 size={22} color="#9200A9" />
              </div>
              <p>Lengkapi rincian komoditas, rincian stok, harga jual</p>
            </div>

            <div className={styles.mainGrid}>
              <MultiImageUploader
                images={images}
                onChange={setImages}
                label="Upload Foto Produk & Video"
                variant="edit"
              />
              <div className={styles.cardContainerBorder}>
                <ProdukIdentityForm
                  produkForm={produkForm}
                  setProdukForm={setProdukForm}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  variant="edit"
                />
              </div>
            </div>
          </div>

          <div className={styles.cardContainerBorder}>
            <ProdukPricingForm
              produkForm={produkForm}
              setProdukForm={setProdukForm}
              variant="edit"
            />
          </div>

          <div className={styles.actionRow}>
            <Button
              variant="outlineYellowDarkText"
              onClick={onClose}
              type="button"
            >
              <ArrowLeft size={16} />
              Kembali
            </Button>
            <Button
              variant="yellowDarkText"
              onClick={handleSubmit}
              type="button"
            >
              <Send size={16} />
              Simpan & Update Produk
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body // <-- Dipindahkan langsung ke root body
  );
}
