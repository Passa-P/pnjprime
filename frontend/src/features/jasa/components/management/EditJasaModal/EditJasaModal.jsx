import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Send, ArrowLeft, Edit3, X } from 'lucide-react';

import useInView from '@/hooks/useInView';
import Alert from '@/components/ui/Alert/Alert';
import Button from '@/components/ui/Button/Button';
import MultiImageUploader from '@/components/ui/MultiImageUploader/MultiImageUploader';
import JasaForm from '@/features/jasa/components/management/JasaForm/JasaForm';
import apiClient from '@/lib/apiClient';
import { ROLES } from '@/features/auth/constants/roles.constants';
import useAuth from '@/features/auth/hooks/useAuth';

import styles from './EditJasaModal.module.css';

export default function EditJasaModal({ item, onClose, onSaved }) {
  const { user } = useAuth();
  const canSetPajak =
    user?.role === ROLES.ADMIN_RTPU || user?.role === ROLES.SUPER_ADMIN;
  const alertRef = useRef(null);
  const { ref: sectionRef, isInView } = useInView();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [images, setImages] = useState([]);
  const [videoLink, setVideoLink] = useState('');
  const [error, setError] = useState('');

  const [jasaForm, setJasaForm] = useState({
    name: '',
    typeId: '',
    department: '',
    isActive: true,
    description: '',
    baseRate: '',
    idPajak: '',
  });

  useEffect(() => {
    if (error && alertRef.current) {
      alertRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [error]);

  // 1. PRE-FILL DATA SAAT MODAL DIBUKA
  useEffect(() => {
    if (item) {
      // Karena item dari CatalogManagement adalah _raw, kita ambil data aslinya
      const raw = item._raw || item;

      setJasaForm({
        name: raw.nama_jasa || '',
        typeId: String(raw.id_jenis_jasa || ''), // Harus String agar cocok dgn Dropdown
        department: raw.user?.jurusan || '',
        isActive: raw.status === 'aktif',
        baseRate: String(raw.harga_jasa || ''),
        idPajak: raw.id_pajak ? String(raw.id_pajak) : '',
      });

      setVideoLink(raw.video_link || '');

      // 2. LOAD GAMBAR LAMA (jika ada)
      if (raw.medias && raw.medias.length > 0) {
        const existingImages = raw.medias.map((m) => ({
          id: m.id_media,
          preview: m.url_file?.startsWith('http')
            ? m.url_file
            : `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8000'}/${m.url_file?.replace(/^\/+/, '')}`,
          type: m.tipe_file?.includes('video') ? 'video' : 'image',
          isExisting: true,
        }));
        setImages(existingImages);
      } else {
        setImages([]);
      }
    }
  }, [item]);

  // 3. SUBMIT KE BACKEND
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setError('');
    // setSuccess('');

    try {
      const formData = new FormData();

      formData.append('_method', 'PUT');

      formData.append('nama_jasa', jasaForm.name);
      formData.append('id_jenis_jasa', jasaForm.typeId);
      formData.append('deskripsi', jasaForm.description);
      formData.append('harga_jasa', jasaForm.baseRate || 0);
      formData.append('status', jasaForm.isActive ? 'aktif' : 'nonaktif');
      formData.append('ketersediaan', 'Tersedia'); // Sesuaikan jika ada state ketersediaan

      formData.append('video_link', videoLink.trim());

      if (canSetPajak && jasaForm.idPajak) {
        formData.append('id_pajak', jasaForm.idPajak);
      }

      // Filter hanya file BARU yang di-upload user
      images.forEach((media) => {
        if (media.file) {
          if (media.type === 'video') {
            formData.append('video', media.file);
          } else {
            formData.append('images[]', media.file);
          }
        }
      });

      const res = await apiClient.post(`/jasa/${item.id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (onSaved && res.data?.data) {
        onSaved({ ...res.data.data, id_jasa: item.id });
      }

      onClose?.();
    } catch (err) {
      console.error(err);

      const errs = err.response?.data?.errors;

      setError(
        errs
          ? Object.values(errs).flat().join(' ')
          : err.response?.data?.message || 'Gagal memperbarui data jasa.'
      );
    } finally {
      setIsSubmitting(false);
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
                <h2>Edit Pelayanan Jasa</h2>
                <Edit3 size={22} color="#9200A9" />
              </div>
              <p>Perbarui rincian layanan pengujian dan tarif dasar</p>
            </div>

            <div className={styles.mainGrid}>
              <div
                className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
                style={{ animationDelay: '0.1s' }}
              >
                <MultiImageUploader
                  images={images}
                  onChange={setImages}
                  label="Upload Foto Layanan & Video"
                  videoLink={videoLink}
                  onVideoLinkChange={setVideoLink}
                  variant="edit"
                />
              </div>
              <div
                className={`${styles.cardContainerBorder} ${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
                style={{ animationDelay: '0.3s' }}
              >
                <JasaForm
                  jasaForm={jasaForm}
                  setJasaForm={setJasaForm}
                  variant="edit"
                  showPajak={canSetPajak}
                />
              </div>
            </div>
          </div>

          {error && (
            <div ref={alertRef}>
              <Alert type="error">{error}</Alert>
            </div>
          )}

          <div
            className={`${styles.actionRow} ${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
            style={{ animationDelay: '0.5s' }}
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
              disabled={isSubmitting}
            >
              <Send size={16} />
              {isSubmitting ? 'Menyimpan...' : 'Simpan & Update Jasa'}
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
