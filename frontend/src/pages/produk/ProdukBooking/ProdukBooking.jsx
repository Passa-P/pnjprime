import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { Megaphone } from 'lucide-react';
import useMultiStep from '@/hooks/useMultiStep';

import ProdukBookingSkeleton from './ProdukBookingSkeleton';
import Stepper from '@/components/ui/Stepper/Stepper';
import ProdukBookingSummary from '@/features/produk/components/booking/ProdukBookingSummary/ProdukBookingSummary';
import BookingStep1Form from '@/features/produk/components/booking/BookingStep1Form/BookingStep1Form';
import BookingStep2Document from '@/features/produk/components/booking/BookingStep2Document/BookingStep2Document';
import BookingStep3Review from '@/features/produk/components/booking/BookingStep3Review/BookingStep3Review';

import useCatalogDetail from '@/features/catalog/hooks/useCatalogDetail';
import { getProductDetailApi } from '@/features/catalog/services/catalogService';
import { 
  createPengajuanApi, 
  getPengajuanDetailApi, 
  verifikasiPengajuanApi 
} from '@/features/order/services/orderService'; 

import styles from './ProdukBooking.module.css';

const STEP_LABELS = ['Detail Booking', 'Dokumen', 'Review'];

const bookingStatusFrom = (statusPengajuan) => {
  if (['Disetujui', 'Diproses', 'Selesai', 'Menunggu Verifikasi Pembayaran'].includes(statusPengajuan)) {
    return 'approved';
  }
  if (['Ditolak', 'Dibatalkan'].includes(statusPengajuan)) return 'cancelled';
  return 'pending';
};

const handleFinishOrder = () => {
  setBookingStatus('finished');
};

export default function ProdukBooking() {
  const location = useLocation();
  const { id } = useParams();

  const isAdmin = location.state?.isAdmin || false; 
  const existingOrderId = location.state?.orderId;

  const [paymentProof, setPaymentProof] = useState(null);
  const { currentStep, nextStep, prevStep, goToStep } = useMultiStep(3);
  const [rejectReason] = useState('Produk tidak relevan');

  const [existingBooking, setExistingBooking] = useState(null);
  const [fetchingDetail, setFetchingDetail] = useState(false);

  const [bookingStatus, setBookingStatus] = useState(
    location.state?.bookingStatus || 'review'
  );

  const [bookingResult, setBookingResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { item: produk, loading } = useCatalogDetail(getProductDetailApi, id);

  useEffect(() => {
    if (!existingOrderId) return;

    let alive = true;
    setFetchingDetail(true);
    goToStep(3);

    getPengajuanDetailApi(existingOrderId)
      .then((data) => {
        if (!alive) return;
        setExistingBooking(data);
        
        // Paksa jadi review kalau Admin
        if (isAdmin) {
          setBookingStatus('review');
        } else {
          setBookingStatus(bookingStatusFrom(data.status_pengajuan));
        }
      })
      .catch((err) => console.error(err))
      .finally(() => { if (alive) setFetchingDetail(false); });

    return () => { alive = false; };
  }, [existingOrderId, isAdmin, goToStep]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  const [formData, setFormData] = useState({
    fullName: '', email: '', bookingDate: '', bookingTime: '', returnTime: '',
    purpose: '', marketingCode: '', additionalRequests: '', bookingType: '',
    useSavedData: true, ktpNumber: '', npwpNumber: '', companyNpwpNumber: '',
    selectedAddons: [], totalPrice: 0,
  });

  const handleStepNext = (stepData) => {
    setFormData((prev) => ({ ...prev, ...stepData }));
    nextStep();
  };

  const handleSubmitBooking = async () => {
    setIsSubmitting(true);
    try {
      const isCompany = formData.bookingType === 'company';

      const payload = {
        keterangan: formData.additionalRequests || null,
        tipe_pemesan: formData.bookingType || null,
        no_ktp: isCompany ? null : (formData.ktpNumber || null),
        no_npwp: (isCompany ? formData.companyNpwpNumber : formData.npwpNumber) || null,
        kode_marketing: formData.marketingCode || null,
        produk_items: [
          {
            id_produk: produk.id,
            jumlah: 1,
            tanggal_mulai: formData.bookingDate,
            waktu_mulai: formData.bookingTime || null,
            waktu_selesai: formData.returnTime || null,
            keperluan: formData.purpose || null,
            permintaan_tambahan: formData.additionalRequests || null,
          },
        ],
      };

      const response = await createPengajuanApi(payload);
      setBookingResult(response);
      setBookingStatus('pending'); 
    } catch (error) {
      alert(error.response?.data?.message || 'Gagal membuat booking.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAdminVerifikasi = async (status) => {
    if (!existingOrderId) return;
    setIsSubmitting(true);
    try {
      await verifikasiPengajuanApi(existingOrderId, {
        status_pengajuan: status, 
        catatan_verifikasi: status === 'Ditolak' ? 'Produk tidak tersedia' : null,
      });
      alert(`Pengajuan berhasil di-${status}`);
      window.location.href = '/pengajuan-layanan'; 
    } catch (error) {
      alert('Gagal memverifikasi pengajuan');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || fetchingDetail) return <ProdukBookingSkeleton isAdmin={isAdmin} />;
  if (!produk) return <div style={{ padding: '5rem', textAlign: 'center' }}>Produk tidak ditemukan.</div>;

  // 👇 KUNCI: KALAU ADMIN, LANGSUNG TAMPILIN REVIEW TANPA CEK PRODUK ORDER/SEWA
  if (!isAdmin && produk.offeringsType === 'productOrder') {
    return (
      <div style={{ padding: '5rem 2rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <Megaphone size={48} color="#FFA500" style={{ margin: '0 auto 1rem' }} />
        <h2>Produk Ini Bukan Untuk Disewa</h2>
        <p>Produk yang Anda pilih adalah <b>Produk Unggulan (Jual)</b>.</p>
      </div>
    );
  }

  const produkBookingData = {
    name: produk.name, type: produk.category || produk.type,
    price: produk.price, image: produk.gallery?.[0] || produk.image,
  };

  const detail = existingBooking?.detail_produks?.[0];
  const reviewFormData = existingBooking
    ? {
        ...formData,
        fullName: existingBooking.user?.nama_user || formData.fullName,
        email: existingBooking.user?.email || formData.email,
        bookingDate: detail?.tanggal_mulai || formData.bookingDate,
        bookingTime: detail?.waktu_mulai || formData.bookingTime,
        returnTime: detail?.waktu_selesai || formData.returnTime,
        purpose: detail?.keperluan || formData.purpose,
        marketingCode: detail?.kode_marketing || formData.marketingCode,
        additionalRequests:
          detail?.permintaan_tambahan || existingBooking.keterangan || formData.additionalRequests,
        bookingType: detail?.tipe_pemesan || formData.bookingType,
        ktpNumber: detail?.no_ktp || formData.ktpNumber,
        npwpNumber: detail?.no_npwp || formData.npwpNumber,
        companyNpwpNumber:
          detail?.tipe_pemesan === 'company'
            ? detail?.no_npwp || formData.companyNpwpNumber
            : formData.companyNpwpNumber,
        useSavedData: false, 
      }
    : formData;

  return (
    <div className={styles.pageWrapper}>
      {/* 👇 SEMBUNYIIN STEPPER KALAU ADMIN */}
      {!isAdmin && (
        <Stepper
          className={styles.stepperWrapper}
          steps={STEP_LABELS}
          currentStep={currentStep}
          completedStep={currentStep === 3 && ['approved', 'cancelled', 'pending'].includes(bookingStatus) ? 3 : 0}
        />
      )}

      <div className={styles.checkoutGrid}>
        <div className={styles.leftColumn}>
          {/* 👇 SEMBUNYIIN STEP 1 & 2 KALAU ADMIN */}
          {!isAdmin && currentStep === 1 && (
            <BookingStep1Form produk={produkBookingData} formData={formData} onNext={handleStepNext} />
          )}

          {!isAdmin && currentStep === 2 && (
            <BookingStep2Document formData={formData} onPrev={prevStep} onNext={handleStepNext} />
          )}

          {/* 👇 KALAU ADMIN, LANGSUNG TAMPILIN STEP 3 (REVIEW) */}
          {(currentStep === 3 || isAdmin) && (
            <BookingStep3Review
              produk={produkBookingData}
              formData={reviewFormData}
              bookingResult={existingBooking || bookingResult}
              bookingStatus={bookingStatus} 
              paymentProof={paymentProof}
              onUploadProof={setPaymentProof}
              onGoToStep={goToStep}
              onPrev={prevStep}
              onSubmit={isAdmin ? () => handleAdminVerifikasi('Disetujui') : handleSubmitBooking}
              onReject={isAdmin ? () => handleAdminVerifikasi('Ditolak') : undefined}
              isSubmitting={isSubmitting}
              isAdmin={isAdmin} 
            />
          )}
        </div>

        <div className={styles.rightColumn}>
          <ProdukBookingSummary
            produk={produkBookingData}
            selectedAddons={formData.selectedAddons}
            showAddons={currentStep >= 3 || isAdmin}
            bookingStatus={bookingStatus}
            onFinishOrder={handleFinishOrder}
            onBack={() => navigate(-1)}
          />
        </div>
      </div>
    </div>
  );
}