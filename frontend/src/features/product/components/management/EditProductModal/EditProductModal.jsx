import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom'; 
import { Send, ArrowLeft, Edit3, X } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import MultiImageUploader from '@/components/ui/MultiImageUploader/MultiImageUploader';
import ProductIdentityForm from '@/features/product/components/management/ProductIdentityForm/ProductIdentityForm';
import ProductPricingForm from '@/features/product/components/management/ProductPricingForm/ProductPricingForm';
import initialEditProductData from '@/features/product/data/editProductDetail';

import styles from './EditProductModal.module.css';

export default function EditProductModal({ onClose, onSave }) {
  const [images, setImages] = useState([]);
  const [activeTab, setActiveTab] = useState('desc');

  const [productForm, setProductForm] = useState({
    name: '',
    sku: '',
    type: '',
    department: '',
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
    setProductForm({
      name: initialEditProductData.name,
      sku: initialEditProductData.sku,
      type: initialEditProductData.type,
      department: initialEditProductData.department,
      description: initialEditProductData.description,
      specification: initialEditProductData.specification,
      sellPrice: initialEditProductData.sellPrice,
      cogs: initialEditProductData.cogs,
      stock: initialEditProductData.stock,
      alertStock: initialEditProductData.alertStock,
      rentPrice: initialEditProductData.rentPrice,
      rentDuration: initialEditProductData.rentDuration,
    });

    setImages(initialEditProductData.images);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave?.({
      ...productForm,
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

              <ProductIdentityForm
                productForm={productForm}
                setProductForm={setProductForm}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                variant="edit"
              />
            </div>
          </div>

          <div className={styles.cardContainerBorder}>
            <ProductPricingForm
              productForm={productForm}
              setProductForm={setProductForm}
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
