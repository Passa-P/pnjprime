import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants.js';
import ImageGallery from '@/components/ui/ImageGallery/ImageGallery';
import JasaDetailSkeleton from './JasaDetailSkeleton';
import JasaDetailSummary from '@/features/jasa/components/view/JasaDetailSummary/JasaDetailSummary';

// 👇 IMPORT API & HOOK UNTUK NARIK DATA
import useCatalogDetail from '@/features/catalog/hooks/useCatalogDetail';
import { getServiceDetailApi } from '@/features/catalog/services/catalogService';

import styles from './JasaDetail.module.css';

export default function JasaDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  // 👇 TARIK DATA DARI DATABASE BERDASARKAN ID
  const {
    item: jasa,
    loading,
    error,
  } = useCatalogDetail(getServiceDetailApi, id);

  const handleConsultation = () => {
    const jasaId = id || jasa?.id;
    navigate(ROUTES.JASA_CONSULTATION.replace(':id', jasaId));
  };

  // 👇 TAMPILAN LOADING
  if (loading) {
    return <JasaDetailSkeleton />;
  }

  // 👇 TAMPILAN ERROR / DATA TIDAK DITEMUKAN
  if (error || !jasa) {
    return (
      <div className={`container ${styles.pageWrapper}`}>
        <p>{error ?? 'Jasa tidak ditemukan.'}</p>
      </div>
    );
  }

  return (
    <>
      <div className={styles.breadcrumb}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={17} strokeWidth={2} />
          <span>Kembali</span>
        </button>

        <span className={styles.breadcrumbSeparator}>/</span>

        <span className={styles.breadcrumbCurrent}>Pelayanan Jasa</span>
      </div>
      
      <div className={`container ${styles.pageWrapper}`}>
        <div className={styles.detailGrid}>
          <div className={styles.leftColumn}>
            {/* 👇 Ganti gambar dummy dengan gambar dari API (mapper sudah handle fallback) */}
            <ImageGallery
              images={jasa.gallery || []}
              videoLink={jasa.videoLink}
              badges={[jasa.type, jasa.status]}
            />

            <div className={styles.descriptionSection}>
              {/* 👇 Ambil Nama Jasa dari Database */}
              <h2 className={styles.jasaTitle}>{jasa.name}</h2>
              <h3 className={styles.sectionHeading}>Deskripsi</h3>
              <div className={styles.descriptionText}>
                {/* 👇 Ambil Deskripsi dari Database, pecah per paragraf */}
                {jasa.description ? (
                  jasa.description
                    .split('\n\n')
                    .map((paragraph, idx) => <p key={idx}>{paragraph}</p>)
                ) : (
                  <p>Belum ada deskripsi untuk jasa ini.</p>
                )}
              </div>
            </div>
          </div>

          <div className={styles.rightColumn}>
            {/* 👇 Lempar data dari database ke Summary */}
            <JasaDetailSummary
              name={jasa.name}
              type={jasa.type}
              department={jasa.department}
              onOrder={handleConsultation}
            />
          </div>
        </div>
      </div>
    </>
  );
}
