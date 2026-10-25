import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Send, ArrowLeft, Edit3, X } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import MultiImageUploader from '@/components/ui/MultiImageUploader/MultiImageUploader';
import JasaForm from '@/features/jasa/components/management/JasaForm/JasaForm';
import initialEditJasaData from '@/features/jasa/data/editJasaDetail';

import styles from './EditJasaModal.module.css';

export default function EditJasaModal({ onClose, onSave }) {
  const [images, setImages] = useState([]);

  const [jasaForm, setJasaForm] = useState({
    name: '',
    type: '',
    department: '',
    isActive: true,
    description: '',
    baseRate: '',
  });

  useEffect(() => {
    setJasaForm({
      name: initialEditJasaData.name,
      type: initialEditJasaData.type,
      department: initialEditJasaData.department,
      isActive: initialEditJasaData.isActive,
      description: initialEditJasaData.description,
      baseRate: initialEditJasaData.baseRate,
    });

    setImages(initialEditJasaData.images);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave?.({
      ...jasaForm,
      images,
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
          <div className={styles.cardContainer}>
            <div className={styles.sectionHeader}>
              <div className={styles.titleRow}>
                <h2>Edit Pelayanan Jasa</h2>
                <Edit3 size={22} color="#9200A9" />
              </div>
              <p>Perbarui rincian layanan pengujian dan tarif dasar</p>
            </div>

            <div className={styles.mainGrid}>
              <MultiImageUploader
                images={images}
                onChange={setImages}
                label="Upload Foto Layanan & Video"
                variant="edit"
              />
              <div className={styles.cardContainerBorder}>
                <JasaForm
                  jasaForm={jasaForm}
                  setJasaForm={setJasaForm}
                  variant="edit"
                />
              </div>
            </div>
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
              Simpan & Update Jasa
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
