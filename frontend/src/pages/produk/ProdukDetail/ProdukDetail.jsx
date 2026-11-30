import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ROUTES } from '@/constants/routes.constants';

import ProdukDetailSkeleton from './ProdukDetailSkeleton';
import ProdukDetailSummary from '@/features/produk/components/view/ProdukDetailSummary/ProdukDetailSummary';
import ProdukDetailTabs from '@/features/produk/components/view/ProdukDetailTabs/ProdukDetailTabs';
import ImageGallery from '@/components/ui/ImageGallery/ImageGallery';

// 👇 IMPORT API UNTUK DETAIL PRODUK
import useCatalogDetail from '@/features/catalog/hooks/useCatalogDetail';
import { getProductDetailApi } from '@/features/catalog/services/catalogService';

import styles from './ProdukDetail.module.css';

export default function ProdukDetail(isProdukUnggulan = true) {
  const navigate = useNavigate();
  const { id } = useParams();
  const { pathname } = useLocation();

  // 👇 Tentukan tipe berdasarkan URL
  const layananType = pathname.startsWith(`${ROUTES.PRODUK_BOOKING_CATALOG}/`)
    ? 'produkBooking'
    : 'produkOrder';

  // 👇 TARIK DATA DARI DATABASE BERDASARKAN ID
  const {
    item: produk,
    loading,
    error,
  } = useCatalogDetail(getProductDetailApi, id);

  const handleOrder = (quantity) => {
    const produkId = id || produk?.id;

    if (layananType === 'produkBooking') {
      navigate(ROUTES.PRODUK_BOOKING.replace(':id', produkId));
    } else {
      navigate(ROUTES.PRODUK_ORDER.replace(':id', produkId), {
        state: { quantity },
      });
    }
  };

  // 👇 TAMPILAN LOADING & ERROR
  if (loading) {
    return <ProdukDetailSkeleton />;
  }

  if (error || !produk) {
    return (
      <div className={`container ${styles.pageWrapper}`}>
        <p>{error ?? 'Produk tidak ditemukan.'}</p>
      </div>
    );
  }

  // 👇 SESUAIKAN DATA DENGAN FORMAT YANG DIMINTA KOMPONEN
  // (Berdasarkan file catalogMapper.js lo)
  const descriptionData = {
    title: produk.name,
    text: produk.description,
    // Fallback jika fitur kosong
    features: produk.features || [],
  };

  const isCustom = /custom/i.test(produk.statusKetersediaan || '');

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
          {layananType === 'produkBooking'
            ? 'Produk Unggulan'
            : 'Produk Pengujian'}
        </span>
      </div>
      <div className={`container ${styles.pageWrapper}`}>
        <div className={styles.detailGrid}>
          <div className={styles.leftColumn}>
            <ImageGallery
              // Ambil gambar dari database (mapper sudah handle fallback gambar)
              images={produk.gallery || []}
              videoLink={produk.videoLink}
              badges={[produk.category, produk.department]}
              availabilityStatus={produk.statusKetersediaan}
            />

            <div className={styles.tabSection}>
              <ProdukDetailTabs
                description={descriptionData}
                specification={produk.specification || []}
                reviewsStats={produk.reviewsStats}
                layananType={layananType}
                availabilityData={produk.availabilityData || {}}
              />
            </div>
          </div>

          <div className={styles.rightColumn}>
            <ProdukDetailSummary
              name={produk.name}
              orders={produk.orders}
              price={produk.price}
              stock={produk.stock}
              layananType={layananType}
              onOrder={handleOrder}
              availabilityStatus={produk.statusKetersediaan}
              type={produk.category}
              department={produk.department}
              preOrderDuration={produk.preOrderDuration}
              preOrderUnit={produk.preOrderUnit}
              isCustom={isCustom}
            />
          </div>
        </div>
      </div>
    </>
  );
}
