import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Megaphone,
  Send,
  Check,
  X,
} from 'lucide-react';

import useInView from '@/hooks/useInView';
import CatalogVerificationDetailSkeleton from './CatalogVerificationDetailSkeleton';
import Button from '@/components/ui/Button/Button';
import Badge from '@/components/ui/Badge/Badge';
import MultiImageUploader from '@/components/ui/MultiImageUploader/MultiImageUploader';

import ActionModal from '@/components/ui/ActionModal/ActionModal';
import ProdukIdentityForm from '@/features/produk/components/management/ProdukIdentityForm/ProdukIdentityForm';
import ProdukPricingForm from '@/features/produk/components/management/ProdukPricingForm/ProdukPricingForm';

import RuanganIdentityForm from '@/features/ruangan/components/management/RuanganIdentityForm/RuanganIdentityForm';
import RuanganPricingForm from '@/features/ruangan/components/management/RuanganPricingForm/RuanganPricingForm';

import JasaForm from '@/features/jasa/components/management/JasaForm/JasaForm';

import {
  getSubmissionDetailApi,
  getPajakAktifApi,
  verifySubmissionApi,
} from '@/features/catalogSubmissions/services/catalogSubmissionService';

import styles from './CatalogVerificationDetail.module.css';
import Textarea from '@/components/ui/Textarea/Textarea';

const submissionTypeConfig = {
  featured: {
    label: 'Produk Unggulan',
  },
  testing: {
    label: 'Produk Pengujian',
  },
  room: {
    label: 'Ruangan',
  },
  service: {
    label: 'Layanan Jasa',
  },
};

const noop = () => {};

export default function CatalogVerificationDetail() {
  const { id } = useParams(); // format: "produk-12" | "ruangan-3" | "jasa-5"
  const navigate = useNavigate();
  const { ref: sectionRef, isInView } = useInView();

  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentStatus, setCurrentStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [actionModal, setActionModal] = useState(null);

  const [activeTab, setActiveTab] = useState('desc');
  const [isRejecting, setIsRejecting] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  const [pajakList, setPajakList] = useState([]);
  const [idPajak, setIdPajak] = useState('');
  const [pajakError, setPajakError] = useState('');

  useEffect(() => {
    let alive = true;

    getPajakAktifApi()
      .then((list) => {
        if (alive) setPajakList(list);
      })
      .catch((err) => {
        console.error('Gagal memuat pajak:', err.response?.data || err.message);
        if (alive) setPajakError('Daftar pajak gagal dimuat.');
      });

    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    let alive = true;
    setLoading(true);

    getSubmissionDetailApi(id)
      .then((data) => {
        if (!alive) return;
        setSubmission(data);
        setCurrentStatus(data.status);
      })
      .catch((err) => {
        console.error(
          'Gagal memuat pengajuan:',
          err.response?.data || err.message
        );
        if (alive) setSubmission(null);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [id]);

  if (loading) {
    return <CatalogVerificationDetailSkeleton />;
  }

  if (!submission) {
    return (
      <main ref={sectionRef} className={styles.container}>
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
        >
          <div className={styles.notFoundCard}>
            <AlertCircle size={36} color="var(--color-error)" />

            <h2>Pengajuan Tidak Ditemukan</h2>

            <p>Data pengajuan katalog yang kamu cari tidak tersedia.</p>

            <Button
              variant="outlineYellowDarkText"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft size={16} />
              Kembali
            </Button>
          </div>
        </div>
      </main>
    );
  }

  const { submissionType, formData, images } = submission;

  const config = submissionTypeConfig[submissionType];

  const isVerified = currentStatus === 'verified';
  const isRejected = currentStatus === 'rejected';
  const isProcess = currentStatus === 'process';

  const hasPricing =
    submissionType === 'featured' ||
    submissionType === 'testing' ||
    submissionType === 'room';

  const alertDelay = 0.1;
  const imageDelay = isRejected ? 0.3 : 0.1;
  const identityDelay = imageDelay + 0.2;
  const pricingDelay = identityDelay + 0.2;

  const rejectionDelay = 0.2;

  const actionDelay =
    isProcess && isRejecting
      ? rejectionDelay + 0.2
      : hasPricing
        ? pricingDelay + 0.2
        : identityDelay + 0.2;

  const handleBack = () => {
    if (isRejecting) {
      setIsRejecting(false);
      setRejectionReason('');
      return;
    }

    navigate(-1);
  };

  // Membuka confirmation modal
  const handleVerify = () => {
    if (isSubmitting || !idPajak) return;

    setActionModal({
      type: 'confirmation',
      variant: 'success',
      icon: Check,
      title: 'Verifikasi Katalog?',
      message: 'Apakah kamu yakin ingin memverifikasi pengajuan katalog ini?',
      confirmText: 'Verifikasi',
      status: 'disetujui',
    });
  };

  const handleReject = () => {
    if (!isRejecting) {
      setIsRejecting(true);
      return;
    }

    if (!rejectionReason.trim() || isSubmitting) return;

    setActionModal({
      type: 'confirmation',
      variant: 'danger',
      icon: X,
      title: 'Tolak Katalog?',
      message: 'Apakah kamu yakin ingin menolak pengajuan katalog ini?',
      confirmText: 'Tolak Katalog',
      status: 'ditolak',
    });
  };

  // Eksekusi verifikasi setelah konfirmasi
  const handleConfirmVerification = async () => {
    if (isSubmitting || !actionModal?.status) return;

    const status = actionModal.status;
    setIsSubmitting(true);

    try {
      await verifySubmissionApi(
        id,
        status,
        status === 'ditolak' ? rejectionReason.trim() : null,
        status === 'disetujui' ? idPajak : null
      );

      setCurrentStatus(status === 'disetujui' ? 'verified' : 'rejected');
      setIsRejecting(false);

      setActionModal({
        type: 'feedback',
        variant: status === 'disetujui' ? 'success' : 'danger',
        icon: Check,
        title:
          status === 'disetujui'
            ? 'Katalog Berhasil Diverifikasi!'
            : 'Katalog Berhasil Ditolak!',
        message:
          status === 'disetujui'
            ? 'Pengajuan katalog berhasil diverifikasi.'
            : 'Pengajuan katalog berhasil ditolak.',
        confirmText: 'Kembali',
      });
    } catch (err) {
      console.error('Gagal verifikasi:', err.response?.data || err.message);

      setActionModal(null);
      alert(err.response?.data?.message || 'Gagal memproses verifikasi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Konfirmasi modal
  const handleActionModalConfirm = async () => {
    if (actionModal?.type === 'feedback') {
      navigate(-1);
      return;
    }

    await handleConfirmVerification();
  };

  // Tutup modal
  const handleActionModalClose = () => {
    if (isSubmitting) return;

    const modal = actionModal;
    setActionModal(null);

    if (modal?.type === 'feedback') {
      navigate(-1);
    }
  };

  return (
    <>
      <main ref={sectionRef} className={styles.container}>
        {/* Rejection Information */}
        {isRejected && (
          <div
            className={`${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{ animationDelay: `${alertDelay}s` }}
          >
            <div className={styles.cancelledAlertBanner}>
              <div className={styles.alertIconWrapper}>
                <Megaphone size={18} />
              </div>

              <div className={styles.alertContent}>
                <h4>Pengajuan {config.label} Ditolak</h4>
                <p>{rejectionReason || submission.rejectionReason}</p>
              </div>
            </div>
          </div>
        )}

        {/* Detail Pengajuan */}
        <div className={styles.transparentContainer}>
          <div className={styles.mainGrid}>
            {/* Image: muncul lebih dahulu */}
            <div
              className={`${styles.animationItem} ${
                isInView ? 'slide-down' : ''
              }`}
              style={{ animationDelay: `${imageDelay}s` }}
            >
              <MultiImageUploader images={images || []} variant="view" />
            </div>

            {/* Identity Form */}
            <div
              className={`${styles.animationItem} ${
                isInView ? 'slide-down' : ''
              } ${styles.cardContainer}`}
              style={{ animationDelay: `${identityDelay}s` }}
            >
              {submissionType === 'featured' || submissionType === 'testing' ? (
                <ProdukIdentityForm
                  produkForm={formData.produkForm}
                  setProdukForm={noop}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  variant="view"
                />
              ) : submissionType === 'room' ? (
                <RuanganIdentityForm
                  ruanganForm={formData.ruanganForm}
                  setRuanganForm={noop}
                  variant="view"
                />
              ) : (
                <JasaForm
                  jasaForm={formData.jasaForm}
                  setJasaForm={noop}
                  variant="view"
                />
              )}
            </div>
          </div>
        </div>

        {/* Pricing */}
        {submissionType === 'featured' || submissionType === 'testing' ? (
          <div
            className={`${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            } ${styles.cardContainer}`}
            style={{ animationDelay: `${pricingDelay}s` }}
          >
            <ProdukPricingForm
              produkForm={formData.produkForm}
              setProdukForm={noop}
              variant="view"
            />
          </div>
        ) : submissionType === 'room' ? (
          <div
            className={`${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            } ${styles.cardContainer}`}
            style={{ animationDelay: `${pricingDelay}s` }}
          >
            <RuanganPricingForm
              ruanganForm={formData.ruanganForm}
              setRuanganForm={noop}
              facilities={formData.facilities || []}
              setFacilities={noop}
              onAddFacility={noop}
              onRemoveFacility={noop}
              variant="view"
            />
          </div>
        ) : null}

        {/* Pilih Pajak (wajib saat verifikasi) */}
        {isProcess && !isRejecting && (
          <div
            className={`${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            } ${styles.cardContainer}`}
            style={{ animationDelay: `${actionDelay}s` }}
          >
            <div className={styles.taxHeader}>
              <h3>Pajak Katalog</h3>
              <p>
                Pilih pajak yang berlaku untuk katalog ini sebelum diverifikasi.
              </p>
            </div>

            <select
              id="idPajak"
              className={styles.taxSelect}
              value={idPajak}
              onChange={(e) => setIdPajak(e.target.value)}
              disabled={isSubmitting}
            >
              <option value="">Pilih pajak...</option>
              {pajakList.map((p) => (
                <option key={p.id_pajak} value={p.id_pajak}>
                  {p.nama_pajak} ({Number(p.persentase_pajak)}%)
                </option>
              ))}
            </select>

            {pajakError && <p className={styles.taxError}>{pajakError}</p>}
          </div>
        )}

        {/* Rejection Form */}
        {isProcess && isRejecting && (
          <div
            className={`${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            } ${styles.cardContainer}`}
            style={{ animationDelay: `${rejectionDelay}s` }}
          >
            <div className={styles.rejectionHeader}>
              <h3>Alasan Penolakan Katalog</h3>

              <p>
                Berikan alasan yang jelas agar pengaju mengetahui bagian yang
                perlu diperbaiki.
              </p>
            </div>

            <Textarea
              id="rejectionReason"
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Tuliskan alasan penolakan katalog..."
              rows={5}
            />
          </div>
        )}

        {/* Action */}
        <div
          className={`${styles.animationItem} ${
            isInView ? 'slide-down' : ''
          } ${styles.actionRow}`}
          style={{ animationDelay: `${actionDelay}s` }}
        >
          <Button variant="outlineYellowDarkText" onClick={handleBack}>
            <ArrowLeft size={16} />
            Kembali
          </Button>

          {isProcess && !isRejecting && (
            <div className={styles.actionGroup}>
              <Button
                variant="red"
                onClick={handleReject}
                disabled={isSubmitting}
              >
                <Send size={16} />
                Tolak Katalog
              </Button>

              <Button
                variant="yellowDarkText"
                onClick={handleVerify}
                disabled={isSubmitting || !idPajak}
              >
                <Send size={16} />
                {isSubmitting ? 'Memproses...' : 'Verifikasi Katalog'}
              </Button>
            </div>
          )}

          {isProcess && isRejecting && (
            <Button
              variant="red"
              onClick={handleReject}
              disabled={!rejectionReason.trim() || isSubmitting}
            >
              <Send size={16} />
              {isSubmitting ? 'Memproses...' : 'Tolak Katalog & Kirim'}
            </Button>
          )}

          {isVerified && (
            <Badge variant="success" size="large" icon={CheckCircle2}>
              {config.label} Terverifikasi
            </Badge>
          )}
        </div>
      </main>

      <ActionModal
        open={!!actionModal}
        type={actionModal?.type || 'confirmation'}
        variant={actionModal?.variant || 'success'}
        icon={actionModal?.icon}
        title={actionModal?.title}
        message={actionModal?.message}
        confirmText={actionModal?.confirmText}
        onConfirm={handleActionModalConfirm}
        onClose={handleActionModalClose}
        isLoading={isSubmitting}
      />
    </>
  );
}
