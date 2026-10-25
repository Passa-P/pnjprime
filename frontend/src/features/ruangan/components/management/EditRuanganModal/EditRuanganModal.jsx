import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Send, ArrowLeft, Edit3, X } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import MultiImageUploader from '@/components/ui/MultiImageUploader/MultiImageUploader';
import RuanganIdentityForm from '@/features/ruangan/components/management/RuanganIdentityForm/RuanganIdentityForm';
import RuanganPricingForm from '@/features/ruangan/components/management/RuanganPricingForm/RuanganPricingForm';
import initialEditRuanganData from '@/features/ruangan/data/editRuanganDetail';

import styles from './EditRuanganModal.module.css';

export default function EditRuanganModal({ onClose, onSave }) {
  const [images, setImages] = useState([]);

  const [ruanganForm, setRuanganForm] = useState({
    name: '',
    code: '',
    location: '',
    type: '',
    layout: '',
    capacity: '',
    description: '',
    publicRate: '',
    internalRate: '',
    duration: '',
  });

  const [facilities, setFacilities] = useState([]);

  useEffect(() => {
    setRuanganForm({
      name: initialEditRuanganData.name,
      code: initialEditRuanganData.code,
      location: initialEditRuanganData.location,
      type: initialEditRuanganData.type,
      layout: initialEditRuanganData.layout,
      capacity: initialEditRuanganData.capacity,
      description: initialEditRuanganData.description,
      publicRate: initialEditRuanganData.publicRate,
      internalRate: initialEditRuanganData.internalRate,
      duration: initialEditRuanganData.duration,
    });

    setImages(initialEditRuanganData.images);
    setFacilities(initialEditRuanganData.facilities);
  }, []);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave?.({
      ...ruanganForm,
      images,
      facilities,
    });
    onClose?.();
  };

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
          {/* Section 1: Identitas & Upload Ruangan */}
          <div className={styles.cardContainer}>
            <div className={styles.sectionHeader}>
              <div className={styles.titleRow}>
                <h2>Edit Ruangan</h2>
                <Edit3 size={22} color="#9200A9" />
              </div>
              <p>Lengkapi rincian tata letak, kapasitas, dan tarif sewa</p>
            </div>

            <div className={styles.mainGrid}>
              <MultiImageUploader
                images={images}
                onChange={setImages}
                label="Upload Foto Ruangan & Video"
                variant="edit"
              />
              <div className={styles.cardContainerBorder}>
                <RuanganIdentityForm
                  ruanganForm={ruanganForm}
                  setRuanganForm={setRuanganForm}
                  variant="edit"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Pricing & Fasilitas */}
          <div className={styles.cardContainerBorder}>
            <RuanganPricingForm
              ruanganForm={ruanganForm}
              setRuanganForm={setRuanganForm}
              facilities={facilities}
              setFacilities={setFacilities}
              onAddFacility={handleAddFacility}
              onRemoveFacility={handleRemoveFacility}
              variant="edit"
            />
          </div>

          {/* Action Buttons */}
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
              Simpan & Update Ruangan
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
