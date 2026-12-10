import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Send, ArrowLeft, Edit3, X } from 'lucide-react';

import useInView from '@/hooks/useInView';
import Alert from '@/components/ui/Alert/Alert';
import Button from '@/components/ui/Button/Button';
import MultiImageUploader from '@/components/ui/MultiImageUploader/MultiImageUploader';
import RuanganIdentityForm from '@/features/ruangan/components/management/RuanganIdentityForm/RuanganIdentityForm';
import RuanganPricingForm from '@/features/ruangan/components/management/RuanganPricingForm/RuanganPricingForm';
import apiClient from '@/lib/apiClient';
import { ROLES } from '@/features/auth/constants/roles.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import {
  toUploaderImages,
  appendNewMedia,
  removedMediaIds,
} from '@/utils/editMedia';

import styles from './EditRuanganModal.module.css';

export default function EditRuanganModal({ item, onClose, onSaved }) {
  const raw = item?._raw;
  const { user } = useAuth();
  const canSetPajak =
    user?.role === ROLES.ADMIN_RTPU || user?.role === ROLES.SUPER_ADMIN;
  const alertRef = useRef(null);
  const { ref: sectionRef, isInView } = useInView();

  const [images, setImages] = useState([]);
  const [videoLink, setVideoLink] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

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
    duration: 'full_day',
    idPajak: '',
  });

  const [facilities, setFacilities] = useState([]);

  useEffect(() => {
    if (error && alertRef.current) {
      alertRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [error]);

  // Isi form dari data asli di database
  useEffect(() => {
    if (!raw) return;

    setRuanganForm((prev) => ({
      ...prev,
      name: raw.nama_ruangan || '',
      location: raw.lokasi || '',
      type: raw.jenis_ruangan || '',
      capacity: raw.kapasitas ? String(raw.kapasitas) : '',
      description: raw.deskripsi || '',
      publicRate: String(Math.round(Number(raw.harga_sewa) || 0)),
      duration: raw.durasi_sewa || 'full_day',
      idPajak: raw.id_pajak ? String(raw.id_pajak) : '',
    }));

    const list = Array.isArray(raw.fasilitas) ? raw.fasilitas : [];
    setFacilities(
      list.map((f, i) => ({
        id: `fas-${i}`,
        name: f.nama || '',
        price: String(f.harga ?? ''),
        qty: Number(f.jumlah) || 1,
        checked: true,
      }))
    );

    setImages(toUploaderImages(raw.medias));
    setVideoLink(raw.video_link || '');
  }, [raw]);

  const handleAddFacility = () => {
    setFacilities((prev) => [
      ...prev,
      { id: Date.now(), name: '', price: '', qty: 1, checked: true },
    ]);
  };

  const handleRemoveFacility = (id) => {
    setFacilities((prev) => prev.filter((f) => f.id !== id));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSaving || !raw) return;

    setIsSaving(true);
    setError('');

    try {
      const fd = new FormData();
      fd.append('nama_ruangan', ruanganForm.name);
      fd.append('jenis_ruangan', ruanganForm.type);
      fd.append('lokasi', ruanganForm.location);
      fd.append('kapasitas', ruanganForm.capacity);
      fd.append('deskripsi', ruanganForm.description);
      fd.append(
        'harga_sewa',
        String(ruanganForm.publicRate || 0).replace(/\D/g, '') || '0'
      );
      fd.append('durasi_sewa', ruanganForm.duration || 'full_day');

      const facilitiesPayload = facilities
        .filter((f) => f.checked && String(f.name).trim() !== '')
        .map((f) => ({
          nama: String(f.name).trim(),
          jumlah: Number(f.qty) || 1,
          harga: Number(String(f.price).replace(/\D/g, '')) || 0,
        }));
      fd.append('facilities', JSON.stringify(facilitiesPayload));

      fd.append('video_link', videoLink.trim());

      if (canSetPajak && ruanganForm.idPajak) {
        fd.append('id_pajak', ruanganForm.idPajak);
      }

      appendNewMedia(fd, images);

      // Route POST /ruangan/{id} sudah ada di api.php (mengarah ke update)
      const res = await apiClient.post(`/ruangan/${raw.id_ruangan}`, fd);

      // Foto lama yang dibuang user. Kegagalan di sini tidak menggagalkan simpan.
      const toDelete = removedMediaIds(raw.medias, images);
      await Promise.allSettled(
        toDelete.map((id) => apiClient.delete(`/media/${id}`))
      );

      const updated = res.data.data;
      if (toDelete.length) {
        updated.medias = (updated.medias || []).filter(
          (m) => !toDelete.includes(m.id_media)
        );
      }

      onSaved?.(updated);
      onClose?.();
    } catch (err) {
      const errs = err.response?.data?.errors;
      setError(
        errs
          ? Object.values(errs).flat().join(' ')
          : err.response?.data?.message || 'Gagal menyimpan perubahan.'
      );
    } finally {
      setIsSaving(false);
    }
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

        <div ref={sectionRef} className={styles.container}>
          <div className={styles.cardContainer}>
            <div className={styles.sectionHeader}>
              <div className={styles.titleRow}>
                <h2>Edit Ruangan</h2>
                <Edit3 size={22} color="#9200A9" />
              </div>
              <p>Lengkapi rincian tata letak, kapasitas, dan tarif sewa</p>
            </div>

            <div className={styles.mainGrid}>
              <div
                className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
                style={{ animationDelay: '0.1s' }}
              >
                <MultiImageUploader
                  images={images}
                  onChange={setImages}
                  label="Upload Foto Ruangan & Video"
                  videoLink={videoLink}
                  onVideoLinkChange={setVideoLink}
                  variant="edit"
                />
              </div>
              <div
                className={`${styles.cardContainerBorder} ${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
                style={{ animationDelay: '0.3s' }}
              >
                <RuanganIdentityForm
                  ruanganForm={ruanganForm}
                  setRuanganForm={setRuanganForm}
                  variant="edit"
                />
              </div>
            </div>
          </div>

          <div
            className={`${styles.cardContainerBorder} ${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
            style={{ animationDelay: '0.5s' }}
          >
            <RuanganPricingForm
              ruanganForm={ruanganForm}
              setRuanganForm={setRuanganForm}
              facilities={facilities}
              setFacilities={setFacilities}
              onAddFacility={handleAddFacility}
              onRemoveFacility={handleRemoveFacility}
              variant="edit"
              showPajak={canSetPajak}
            />
          </div>

          {error && (
            <div ref={alertRef}>
              <Alert type="error">{error}</Alert>
            </div>
          )}

          <div
            className={`${styles.actionRow} ${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
            style={{ animationDelay: '0.7s' }}
          >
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
              disabled={isSaving}
            >
              <Send size={16} />
              {isSaving ? 'Menyimpan...' : 'Simpan & Update Ruangan'}
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
