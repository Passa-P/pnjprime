
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertCircle, Megaphone } from 'lucide-react';

import useInView from '@/hooks/useInView';
import Button from '@/components/ui/Button/Button';
import Badge from '@/components/ui/Badge/Badge';
import Stepper from '@/components/ui/Stepper/Stepper';
import MultiImageUploader from '@/components/ui/MultiImageUploader/MultiImageUploader';

import ProdukIdentityForm from '@/features/produk/components/management/ProdukIdentityForm/ProdukIdentityForm';
import ProdukPricingForm from '@/features/produk/components/management/ProdukPricingForm/ProdukPricingForm';

import RuanganIdentityForm from '@/features/ruangan/components/management/RuanganIdentityForm/RuanganIdentityForm';
import RuanganPricingForm from '@/features/ruangan/components/management/RuanganPricingForm/RuanganPricingForm';

import JasaForm from '@/features/jasa/components/management/JasaForm/JasaForm';

import { MOCK_CATALOG_SUBMISSIONS } from '../CatalogSubmissionHistory/catalogSubmissionData';

import styles from './CatalogSubmissionDetail.module.css';

const submissionTypeConfig = {
  featured: {
    label: 'Produk Unggulan',
    step1: 'Mengajukan Produk Unggulan',
    step2: 'Produk Diverifikasi',
  },
  testing: {
    label: 'Produk Pengujian',
    step1: 'Mengajukan Produk Pengujian',
    step2: 'Produk Pengujian Diverifikasi',
  },
  room: {
    label: 'Ruangan',
    step1: 'Mengajukan Ruangan',
    step2: 'Ruangan Diverifikasi',
  },
  service: {
    label: 'Layanan Jasa',
    step1: 'Mengajukan Layanan Jasa',
    step2: 'Layanan Jasa Diverifikasi',
  },
};

const noop = () => {};

export default function CatalogSubmissionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('desc');

  const { ref: sectionRef, isInView } = useInView();

  const alertDelay = 0.1;
  const uploaderDelay = 0.3;
  const identityDelay = 0.5;
  const pricingDelay = 0.7;
  const actionDelay = 0.9;

  const submission = MOCK_CATALOG_SUBMISSIONS.find(
    (item) => item.id === Number(id)
  );

  if (!submission) {
    return (
      <main className={styles.container}>
        <div className={styles.notFoundCard}>
          <AlertCircle size={36} color="var(--color-error)" />
          <h2>Pengajuan Tidak Ditemukan</h2>
          <p>
            Data pengajuan katalog yang kamu cari tidak tersedia.
          </p>
          <Button
            variant="outlineYellowDarkText"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={16} />
            Kembali
          </Button>
        </div>
      </main>
    );
  }

  const {
    status,
    submissionType,
    formData,
    images,
    title,
    noProduk,
    submissionDate,
    rejectionReason,
  } = submission;

  const config = submissionTypeConfig[submissionType];

  const isVerified = status === 'verified';
  const isRejected = status === 'rejected';

  const steps = config
    ? [config.step1, config.step2]
    : [];

  const handleBack = () => navigate(-1);

  return (
    <main ref={sectionRef} className={styles.container}>
      {/* Stepper / Rejection Information */}
      <div
        className={`${styles.animationItem} ${
          isInView ? 'slide-down' : ''
        }`}
        style={{ animationDelay: `${alertDelay}s` }}
      >
        {isRejected ? (
          <div className={styles.cancelledAlertBanner}>
            <div className={styles.alertIconWrapper}>
              <Megaphone size={18} />
            </div>
            <div className={styles.alertContent}>
              <h4>Pengajuan {config.label} Ditolak</h4>
              <p>Pengajuan katalog ini belum dapat diverifikasi.</p>
            </div>
          </div>
        ) : (
          <Stepper
            steps={steps}
            currentStep={2}
            completedStep={isVerified ? 2 : 1}
            className={styles.detailStepper}
          />
        )}
      </div>

      {/* Detail Pengajuan */}
      <div className={styles.transparentContainer}>
        <div className={styles.mainGrid}>
          <div
            className={`${styles.animationItem} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{ animationDelay: `${uploaderDelay}s` }}
          >
            <MultiImageUploader
              images={images || []}
              variant="view"
            />
          </div>

          <div
            className={`${styles.animationItem} ${styles.cardContainer} ${
              isInView ? 'slide-down' : ''
            }`}
            style={{ animationDelay: `${identityDelay}s` }}
          >
            {submissionType === 'featured' ||
            submissionType === 'testing' ? (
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
      {(submissionType === 'featured' ||
        submissionType === 'testing') && (
        <div
          className={`${styles.animationItem} ${styles.cardContainer} ${
            isInView ? 'slide-down' : ''
          }`}
          style={{ animationDelay: `${pricingDelay}s` }}
        >
          <ProdukPricingForm
            produkForm={formData.produkForm}
            setProdukForm={noop}
            variant="view"
          />
        </div>
      )}

      {submissionType === 'room' && (
        <div
          className={`${styles.animationItem} ${styles.cardContainer} ${
            isInView ? 'slide-down' : ''
          }`}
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
      )}

      {/* Action */}
      <div
        className={`${styles.animationItem} ${styles.actionRow} ${
          isInView ? 'slide-down' : ''
        }`}
        style={{ animationDelay: `${actionDelay}s` }}
      >
        <Button
          variant="outlineYellowDarkText"
          onClick={handleBack}
        >
          <ArrowLeft size={16} />
          Kembali
        </Button>

        {isVerified && (
          <Badge
            variant="success"
            size="large"
            icon={CheckCircle2}
          >
            {config.label} Terverifikasi
          </Badge>
        )}
      </div>
    </main>
  );
}
