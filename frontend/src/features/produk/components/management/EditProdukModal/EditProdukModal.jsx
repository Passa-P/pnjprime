import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Send, ArrowLeft, Edit3, X } from 'lucide-react';

import useInView from '@/hooks/useInView';
import Button from '@/components/ui/Button/Button';
import Alert from '@/components/ui/Alert/Alert';
import MultiImageUploader from '@/components/ui/MultiImageUploader/MultiImageUploader';
import ProdukIdentityForm from '@/features/produk/components/management/ProdukIdentityForm/ProdukIdentityForm';
import ProdukPricingForm from '@/features/produk/components/management/ProdukPricingForm/ProdukPricingForm';
import apiClient from '@/lib/apiClient';
import { ROLES } from '@/features/auth/constants/roles.constants';
import useAuth from '@/features/auth/hooks/useAuth';
import {
  toUploaderImages,
  appendNewMedia,
  removedMediaIds,
} from '@/utils/editMedia';

import styles from './EditProdukModal.module.css';

export default function EditProdukModal({ item, onClose, onSaved }) {
  const raw = item?._raw;
  const { user } = useAuth();
  const canSetPajak =
    user?.role === ROLES.ADMIN_RTPU || user?.role === ROLES.SUPER_ADMIN;
  const alertRef = useRef(null);
  const { ref: sectionRef, isInView } = useInView();

  const [images, setImages] = useState([]);
  const [videoLink, setVideoLink] = useState('');
  const [activeTab, setActiveTab] = useState('desc');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const [produkForm, setProdukForm] = useState({
    category: 'featured',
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
    idPajak: '',
    status: '',
  });

  useEffect(() => {
    if (error && alertRef.current) {
      alertRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [error]);

  useEffect(() => {
    if (!raw) return;

    const isRent = raw.tipe_transaksi === 'sewa';
    const price = String(Math.round(Number(raw.harga_produk) || 0));

    setProdukForm((prev) => ({
      ...prev,
      category: isRent ? 'rental' : 'featured',
      name: raw.nama_produk || '',
      type: raw.jenis_produk || '',
      department: raw.user?.jurusan || '',
      description: raw.deskripsi || '',
      specification: raw.spesifikasi || '',
      sellPrice: isRent ? '' : price,
      rentPrice: isRent ? price : '',
      stock: String(raw.kuantitas ?? ''),
      idPajak: raw.id_pajak ? String(raw.id_pajak) : '',
      status: raw.status_ketersediaan || '',
    }));

    setImages(toUploaderImages(raw.medias));

    setVideoLink(raw.video_link || '');
  }, [raw]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSaving || !raw) return;

    setIsSaving(true);
    setError('');

    try {
      const fd = new FormData();
      fd.append('nama_produk', produkForm.name);
      fd.append('jenis_produk', produkForm.type);
      fd.append('deskripsi', produkForm.description);
      fd.append('spesifikasi', produkForm.specification);
      fd.append(
        'harga_produk',
        String(produkForm.sellPrice || produkForm.rentPrice || 0).replace(
          /\D/g,
          ''
        ) || '0'
      );
      fd.append('kuantitas', produkForm.stock || 0);
      if (produkForm.category === 'featured' && produkForm.status) {
        fd.append('status_ketersediaan', produkForm.status);
      }
      fd.append(
        'tipe_transaksi',
        produkForm.category === 'featured' ? 'jual' : 'sewa'
      );

      fd.append('video_link', videoLink.trim());

      if (canSetPajak && produkForm.idPajak) {
        fd.append('id_pajak', produkForm.idPajak);
      }

      appendNewMedia(fd, images);

      const res = await apiClient.post(`/produk/${raw.id_produk}`, fd);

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

        <div className={styles.container} ref={sectionRef}>
          <div className={styles.cardContainer}>
            <div className={styles.sectionHeader}>
              <div className={styles.titleRow}>
                <h2>Edit Produk (Katalog)</h2>
                <Edit3 size={22} color="#9200A9" />
              </div>
              <p>Lengkapi rincian komoditas, rincian stok, harga jual</p>
            </div>

            <div className={styles.mainGrid}>
              <div
                className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
                style={{ animationDelay: '0.1s' }}
              >
                <MultiImageUploader
                  images={images}
                  onChange={setImages}
                  label="Upload Foto Produk & Video"
                  videoLink={videoLink}
                  onVideoLinkChange={setVideoLink}
                  variant="edit"
                />
              </div>
              <div
                className={`${styles.cardContainerBorder} ${styles.animationItem} ${
                  isInView ? 'slide-down' : ''
                }`}
                style={{ animationDelay: '0.3s' }}
              >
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

          <div
            className={`${styles.cardContainerBorder} ${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{ animationDelay: '0.5s' }}
          >
            <ProdukPricingForm
              produkForm={produkForm}
              setProdukForm={setProdukForm}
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
            className={`${styles.actionRow} ${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            }`}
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
              {isSaving ? 'Menyimpan...' : 'Simpan & Update Produk'}
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
