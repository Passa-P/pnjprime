import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Send, ArrowLeft, Edit3, X } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import MultiImageUploader from '@/components/ui/MultiImageUploader/MultiImageUploader';
import RoomIdentityForm from '@/features/room/components/management/RoomIdentityForm/RoomIdentityForm';
import RoomPricingForm from '@/features/room/components/management/RoomPricingForm/RoomPricingForm';
import initialEditRoomData from '@/features/room/data/editRoomDetail';

import styles from './EditRoomModal.module.css';

export default function EditRoomModal({ onClose, onSave }) {
  const [images, setImages] = useState([]);

  const [roomForm, setRoomForm] = useState({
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
    setRoomForm({
      name: initialEditRoomData.name,
      code: initialEditRoomData.code,
      location: initialEditRoomData.location,
      type: initialEditRoomData.type,
      layout: initialEditRoomData.layout,
      capacity: initialEditRoomData.capacity,
      description: initialEditRoomData.description,
      publicRate: initialEditRoomData.publicRate,
      internalRate: initialEditRoomData.internalRate,
      duration: initialEditRoomData.duration,
    });

    setImages(initialEditRoomData.images);
    setFacilities(initialEditRoomData.facilities);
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
      ...roomForm,
      images,
      facilities,
    });
    onClose?.();
  };

  return createPortal(
    <div className={styles.modalOverlay} onClick={onClose}>
      <div
        className={styles.modalContent}
        onClick={(e) => e.stopPropagation()}
      >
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

              <RoomIdentityForm
                roomForm={roomForm}
                setRoomForm={setRoomForm}
                variant="edit"
              />
            </div>
          </div>

          {/* Section 2: Pricing & Fasilitas */}
          <div className={styles.cardContainerBorder}>
            <RoomPricingForm
              roomForm={roomForm}
              setRoomForm={setRoomForm}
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