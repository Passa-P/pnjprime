import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ROUTES } from '@/constants/routes.constants';

import RuanganDetailSkeleton from './RuanganDetailSkeleton';
import RuanganDetailTabs from '@/features/ruangan/components/view/RuanganDetailTabs/RuanganDetailTabs';
import RuanganDetailSummary from '@/features/ruangan/components/view/RuanganDetailSummary/RuanganDetailSummary';
import ImageGallery from '@/components/ui/ImageGallery/ImageGallery';
import useCatalogDetail from '@/features/catalog/hooks/useCatalogDetail';
import { getRoomDetailApi } from '@/features/catalog/services/catalogService';

import styles from './RuanganDetail.module.css';

export default function RuanganDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  // 👇 1. Tarik data dari database
  const { item: room, loading, error } = useCatalogDetail(getRoomDetailApi, id);

  const handleBooking = () => {
    try {
      sessionStorage.removeItem(`booking-draft-${id}`);
      sessionStorage.removeItem(`booking-step-${id}`);
    } catch {
      /* storage diblokir: abaikan */
    }

    navigate(ROUTES.RUANGAN_BOOKING.replace(':id', id));
  };

  // 👇 2. Tampilan Loading
  if (loading) {
    return <RuanganDetailSkeleton />;
  }

  // 👇 3. Tampilan Error / Data Kosong
  if (error || !room) {
    return (
      <div className={`container ${styles.pageWrapper}`}>
        <p>{error ?? 'Ruangan tidak ditemukan.'}</p>
      </div>
    );
  }

  // 👇 4. Siapkan data untuk komponen Tab
  const description = {
    title: room.name,
    text: room.description,
  };

  // 👇 5. Siapkan data untuk Summary (sesuaikan dengan yg diminta komponen)
  const roomInfo = {
    facility: room.facility || room.type,
    type: room.type,
    capacity: room.capacity ? `${room.capacity} orang` : '-',
    location: room.location || '-',
  };

  // 👇 6. Fallback ulasan jika di database belum ada
  const reviewsStats = room.reviewsStats || {
    average: '0',
    totalReviews: '0',
    bars: [
      { stars: 5, percentage: 0, count: 0 },
      { stars: 4, percentage: 0, count: 0 },
      { stars: 3, percentage: 0, count: 0 },
      { stars: 2, percentage: 0, count: 0 },
      { stars: 1, percentage: 0, count: 0 },
    ],
    items: [],
  };

  // 👇 7. Fallback ketersediaan (kalender)
  const availabilityData = room.availabilityData || {};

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

        <span className={styles.breadcrumbCurrent}>
          Peminjaman Ruangan
        </span>
      </div>
      
      <div className={`container ${styles.pageWrapper}`}>
        <div className={styles.detailGrid}>
          <div className={styles.leftColumn}>
            {/* 👇 Gallery dari API */}
            <ImageGallery
              images={room.gallery || []}
              videoLink={room.videoLink}
              badges={[room.type]}
            />

            <div className={styles.tabSection}>
              <RuanganDetailTabs
                description={description}
                availabilityData={availabilityData}
                reviewsStats={reviewsStats}
              />
            </div>
          </div>

          <div className={styles.rightColumn}>
            <RuanganDetailSummary
              name={room.name}
              price={room.price}
              ruanganInfo={roomInfo}
              onBooking={handleBooking}
            />
          </div>
        </div>
      </div>
    </>
  );
}
