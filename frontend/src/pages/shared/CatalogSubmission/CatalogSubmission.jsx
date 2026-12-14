import { useState, useEffect, useRef } from 'react';
import {
  Package,
  Building2,
  Bookmark,
  Send,
  ArrowLeft,
  TriangleAlert,
  FileText,
  Check,
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';

import {
  generateSku,
  generateRuanganCode,
} from '@/utils/generators/generateCode';

import { ROLES } from '@/features/auth/constants/roles.constants';
import ActionModal from '@/components/ui/ActionModal/ActionModal';
import useAuth from '@/features/auth/hooks/useAuth';
import DashboardHero from '@/features/dashboard/components/DashboardHero/DashboardHero';
import RadioCard from '@/components/ui/RadioCard/RadioCard';
import Button from '@/components/ui/Button/Button';
import MultiImageUploader from '@/components/ui/MultiImageUploader/MultiImageUploader';
import apiClient from '@/lib/apiClient';

import useInView from '@/hooks/useInView';
import Alert from '@/components/ui/Alert/Alert';
import ProdukIdentityForm from '@/features/produk/components/management/ProdukIdentityForm/ProdukIdentityForm';
import ProdukPricingForm from '@/features/produk/components/management/ProdukPricingForm/ProdukPricingForm';
import RuanganIdentityForm from '@/features/ruangan/components/management/RuanganIdentityForm/RuanganIdentityForm';
import RuanganPricingForm from '@/features/ruangan/components/management/RuanganPricingForm/RuanganPricingForm';
import JasaForm from '@/features/jasa/components/management/JasaForm/JasaForm';

import styles from './CatalogSubmission.module.css';

const submissionHeroChips = [
  { id: 1, icon: TriangleAlert, label: '+15 Katalog Diajukan' },
  { id: 2, icon: FileText, label: '+9 Katalog Terverifikasi' },
];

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
  {
    value: 'jasa',
    icon: Bookmark,
    title: 'Tambah Pelayanan Jasa',
    subtitle: 'Tambah Jasa Baru',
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

// Contoh hasil: "Senin, 16 November 2026"
const formatTanggalHariIni = () =>
  new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

export default function CatalogSubmission() {
  const { user } = useAuth();
  const isAdminP3M = user?.role === ROLES.ADMIN_P3M;
  const isAdminRtpu = user?.role === ROLES.ADMIN_RTPU;
  const canSetPajak = isAdminRtpu || user?.role === ROLES.SUPER_ADMIN;
  const navigate = useNavigate();
  const alertRef = useRef(null);
  const { ref: sectionRef, isInView } = useInView();

  const [actionModal, setActionModal] = useState(null);
  const [error, setError] = useState('');
  const [layananType, setLayananType] = useState('produk');
  const [isTypeChanged, setIsTypeChanged] = useState(false);

  const handleLayananTypeChange = (value) => {
    setIsTypeChanged(true);
    setLayananType(value);
  };

  const [images, setImages] = useState([]);
  const [videoLink, setVideoLink] = useState('');
  const [activeTab, setActiveTab] = useState('desc');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dateText, setDateText] = useState(formatTanggalHariIni);

  useEffect(() => {
    if (error && alertRef.current) {
      alertRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [error]);

  // Cek tiap menit supaya tanggal berganti otomatis saat lewat tengah malam
  useEffect(() => {
    const timer = setInterval(() => {
      setDateText(formatTanggalHariIni());
    }, 60 * 1000);

    return () => clearInterval(timer);
  }, []);

  const [produkForm, setProdukForm] = useState({
    category: 'featured',
    name: '',
    sku: 'PRD-9523-1234',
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
    idPajak: '',
  });

  const isCustomProduk =
    layananType === 'produk' &&
    produkForm.category === 'featured' &&
    /custom/i.test(produkForm.status || '');

  const [ruanganForm, setRuanganForm] = useState({
    name: '',
    code: 'ROOM-1312-2353',
    location: '',
    type: '',
    layout: '',
    capacity: '',
    description: '',
    publicRate: '',
    internalRate: '',
    duration: '',
    idPajak: '',
  });

  const [jasaForm, setJasaForm] = useState({
    name: '',
    typeId: '',
    department: '',
    isActive: true,
    description: '',
    baseRate: '',
    idPajak: '',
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

  
  // Validasi sebelum mulai submit
  const handleSubmit = () => {
    if (isSubmitting) return;

    // Validasi sebelum membuka modal konfirmasi
    if (layananType === 'jasa' && !jasaForm.typeId) {
      setError('Pilih Jenis Jasa terlebih dahulu.');
      return;
    }

    if (layananType === 'produk' && isAdminRtpu && !produkForm.department) {
      setError('Pilih Jurusan/Unit asal produk terlebih dahulu.');
      return;
    }

    if (layananType === 'produk') {
      if (produkForm.category === 'featured' && !produkForm.status) {
        setError('Status produk wajib dipilih.');
        return;
      }

      const hasPhoto = images.some((m) => m.type !== 'video' && m.file);
      if (!hasPhoto) {
        setError('Foto produk wajib diunggah minimal satu.');
        return;
      }

      if (!isCustomProduk) {
        if (String(produkForm.stock ?? '').trim() === '') {
          setError('Jumlah stok wajib diisi.');
          return;
        }
        if (String(produkForm.alertStock ?? '').trim() === '') {
          setError('Batas alarm minim stok wajib diisi.');
          return;
        }
      }
    }

    setError('');

    const itemName =
      layananType === 'produk'
        ? 'produk'
        : layananType === 'ruangan'
          ? 'ruangan'
          : 'jasa';

    setActionModal({
      type: 'confirmation',
      variant: 'success',
      icon: Check,
      title: `Ajukan ${itemName.charAt(0).toUpperCase() + itemName.slice(1)}?`,
      message: `Apakah kamu yakin ingin menyimpan dan mengajukan ${itemName} ini?`,
      confirmText: 'Konfirmasi',
    });
  };

  const handleConfirmSubmit = async () => {
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);
      setError('');

      const formData = new FormData();

      let endpoint = '';

      if (layananType === 'produk') {
        endpoint = '/produk';
        formData.append('nama_produk', produkForm.name);
        formData.append('jenis_produk', produkForm.type);
        formData.append('status_ketersediaan', produkForm.status || 'Ready Stok');

        if (isAdminRtpu) {
          formData.append('asal_unit', produkForm.department);
        }

        formData.append('deskripsi', produkForm.description);
        formData.append('spesifikasi', produkForm.specification);
        formData.append(
          'harga_produk',
          isCustomProduk ? 0 : produkForm.sellPrice || produkForm.rentPrice || 0
        );
        formData.append('kuantitas', isCustomProduk ? 0 : produkForm.stock);
        formData.append(
          'tipe_transaksi',
          produkForm.category === 'featured' ? 'jual' : 'sewa'
        );
      } else if (layananType === 'ruangan') {
        endpoint = '/ruangan';
        formData.append('nama_ruangan', ruanganForm.name);
        formData.append('jenis_ruangan', ruanganForm.type);
        formData.append('lokasi', ruanganForm.location);
        formData.append('kapasitas', ruanganForm.capacity);
        formData.append('deskripsi', ruanganForm.description);
        formData.append('harga_sewa', ruanganForm.publicRate || 0);
        formData.append('durasi_sewa', ruanganForm.duration || 'full_day');

        const facilitiesPayload = facilities
          .filter((f) => f.checked && f.name.trim() !== '')
          .map((f) => ({
            nama: f.name.trim(),
            jumlah: Number(f.qty) || 1,
            harga: Number(String(f.price).replace(/\D/g, '')) || 0,
          }));

        formData.append('facilities', JSON.stringify(facilitiesPayload));
      } else {
        endpoint = '/jasa';
        formData.append('nama_jasa', jasaForm.name);
        formData.append('id_jenis_jasa', jasaForm.typeId);
        formData.append('deskripsi', jasaForm.description);
        formData.append('harga_jasa', jasaForm.baseRate || 0);
        formData.append('ketersediaan', 'Tersedia');
        formData.append('status', 'aktif');
      }

      if (canSetPajak) {
        const activeForm =
          layananType === 'produk'
            ? produkForm
            : layananType === 'ruangan'
              ? ruanganForm
              : jasaForm;

        if (activeForm.idPajak) {
          formData.append('id_pajak', activeForm.idPajak);
        }
      }

      if (videoLink.trim() !== '') {
        formData.append('video_link', videoLink.trim());
      }

      images.forEach((media) => {
        if (media.file) {
          if (media.type === 'video') {
            formData.append('video', media.file);
          } else {
            formData.append('images[]', media.file);
          }
        }
      });

      await apiClient.post(endpoint, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const itemName =
        layananType === 'produk'
          ? 'Produk'
          : layananType === 'ruangan'
            ? 'Ruangan'
            : 'Jasa';

      setActionModal({
        type: 'feedback',
        variant: 'success',
        icon: Check,
        title: `${itemName} Berhasil Diajukan!`,
        message: `${itemName} berhasil disimpan dan diajukan untuk proses verifikasi.`,
        confirmText: 'Kembali',
      });
      } catch (err) {
        console.error('Gagal menyimpan data:', err.response?.data || err.message);

        const validationErrors = err.response?.data?.errors;
        const firstError = validationErrors
          ? Object.values(validationErrors).flat()[0]
          : null;

        setError(firstError || err.response?.data?.message || 'Gagal menyimpan data. Silakan coba lagi.');

        setActionModal(null);
      } finally {
        setIsSubmitting(false);
      }
  };

  const handleActionModalConfirm = async () => {
    if (actionModal?.type === 'feedback') {
      navigate('/manajemen-katalog');
      return;
    }

    await handleConfirmSubmit();
  };

  const handleActionModalClose = () => {
    if (isSubmitting) return;

    const modal = actionModal;
    setActionModal(null);

    if (modal?.type === 'feedback') {
      navigate('/manajemen-katalog');
    }
  };

  return (
    <>
      {isAdminP3M && (
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.1s' }}
        >
          <DashboardHero
            userName="Admin P3M"
            dateText={dateText}
            monitoringChips={submissionHeroChips}
            variant="submission"
          />
        </div>
      )}
      <div className={styles.container} ref={sectionRef}>
        <div className={styles.transparentContainer}>
          <div
            className={`${styles.sectionHeader} ${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{ animationDelay: isAdminP3M ? '0.3s' : '0.1s' }}
          >
            <h2>
              {layananType === 'produk'
                ? 'Tambah Produk'
                : layananType === 'ruangan'
                  ? 'Tambah Ruangan'
                  : 'Tambah Pelayanan Jasa'}
            </h2>
            <p>Lengkapi rincian komoditas, rincian stok, harga jual</p>
          </div>

          <RadioCard
            name="layananTypeSelect"
            variant="secondary"
            columns={3}
            options={layananTypeOptions}
            selectedValue={layananType}
            onChange={handleLayananTypeChange}
            animateOptions
          />

          <div className={styles.mainGrid}>
            <div
              key={`uploader-${layananType}`}
              className={`${styles.animationItem} ${
                isInView ? 'slide-down' : ''
              }`}
              style={{
                animationDelay: isTypeChanged
                  ? '0s'
                  : isAdminP3M
                    ? '1s'
                    : '0.8s',
              }}
            >
              <MultiImageUploader
                images={images}
                onChange={setImages}
                label={
                  layananType === 'produk'
                    ? 'Upload Foto Produk & Video'
                    : layananType === 'ruangan'
                      ? 'Upload Foto Ruangan & Video'
                      : 'Upload Foto Jasa & Video'
                }
                videoLink={videoLink}
                onVideoLinkChange={setVideoLink}
              />
            </div>

            <div
              key={`identity-${layananType}`}
              className={`${styles.cardContainer} ${styles.animationItem} ${
                isInView ? 'slide-down' : ''
              }`}
              style={{
                animationDelay: isTypeChanged
                  ? '0.1s'
                  : isAdminP3M
                    ? '1.2s'
                    : '1s',
              }}
            >
              {layananType === 'produk' ? (
                <ProdukIdentityForm
                  produkForm={produkForm}
                  setProdukForm={setProdukForm}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  onRandomizeSku={handleRandomizeSku}
                  showUnit={isAdminRtpu}
                />
              ) : layananType === 'ruangan' ? (
                <RuanganIdentityForm
                  ruanganForm={ruanganForm}
                  setRuanganForm={setRuanganForm}
                  onRandomizeCode={handleRandomizeRuanganCode}
                />
              ) : (
                <JasaForm
                  jasaForm={jasaForm}
                  setJasaForm={setJasaForm}
                  showPajak={canSetPajak}
                />
              )}
            </div>
          </div>
        </div>

        {layananType !== 'jasa' && !isCustomProduk && (
          <div
            key={`pricing-${layananType}`}
            className={`${styles.cardContainer} ${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{
              animationDelay: isTypeChanged
                ? '0.2s'
                : isAdminP3M
                  ? '1.5s'
                  : '1.3s',
            }}
          >
            {layananType === 'produk' ? (
              <ProdukPricingForm
                produkForm={produkForm}
                setProdukForm={setProdukForm}
                showPajak={canSetPajak}
              />
            ) : (
              <RuanganPricingForm
                ruanganForm={ruanganForm}
                setRuanganForm={setRuanganForm}
                facilities={facilities}
                setFacilities={setFacilities}
                onAddFacility={handleAddFacility}
                onRemoveFacility={handleRemoveFacility}
                showPajak={canSetPajak}
              />
            )}
          </div>
        )}

        {error && (
          <div
            ref={alertRef}
            className={`${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            }`}
          >
            <Alert type="error">{error}</Alert>
          </div>
        )}

        <div
          className={`${styles.actionRow} ${styles.animationItem} ${
            isInView ? 'slide-down' : ''
          }`}
          style={{ animationDelay: isAdminP3M ? '1.8s' : '1.6s' }}
        >
          <Button variant="outlineYellowDarkText" onClick={() => navigate(-1)}>
            <ArrowLeft size={16} />
            Kembali
          </Button>
          <Button
            variant="yellowDarkText"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            <Send size={16} />
            {isSubmitting
              ? 'Menyimpan...'
              : layananType === 'produk'
                ? 'Simpan & Ajukan Produk'
                : layananType === 'ruangan'
                  ? 'Simpan & Ajukan Ruangan'
                  : 'Simpan & Ajukan Jasa'}
          </Button>
        </div>
      </div>

      <ActionModal
        open={!!actionModal}
        type={actionModal?.type}
        variant={actionModal?.variant}
        icon={actionModal?.icon}
        title={actionModal?.title}
        message={actionModal?.message}
        confirmText={actionModal?.confirmText}
        cancelText="Batal"
        onConfirm={handleActionModalConfirm}
        onClose={handleActionModalClose}
        isLoading={isSubmitting}
      />
    </>
  );
}
