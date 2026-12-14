import { useEffect, useState } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { Megaphone } from 'lucide-react';
import useMultiStep from '@/hooks/useMultiStep';
import apiClient from '@/lib/apiClient';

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
  verifikasiPengajuanApi,
  selesaikanPengajuanApi
} from '@/features/order/services/orderService'; 

import { ROUTES } from '@/constants/routes.constants.js';
import styles from './ProdukBooking.module.css';

const STEP_LABELS = ['Detail Booking', 'Dokumen', 'Review'];

const bookingStatusFrom = (statusPengajuan) => {
  if (statusPengajuan === 'Selesai') return 'finished';
  if (statusPengajuan === 'Menunggu Verifikasi Pembayaran') return 'verifying';
  if (['Disetujui', 'Diproses', 'Pembayaran Ditolak'].includes(statusPengajuan)) {
    return 'approved';
  }
  if (['Ditolak', 'Dibatalkan'].includes(statusPengajuan)) return 'cancelled';
  return 'pending';
};

const mapSavedDocuments = (p) => ({
  ktpNumber: p.dokumen?.no_ktp || '',
  hasKtpFile: Boolean(p.dokumen?.has_file_ktp),
  npwpNumber: p.dokumen?.no_npwp || '',
  hasNpwpFile: Boolean(p.dokumen?.has_file_npwp),
  companyNpwpNumber: p.dokumen?.no_npwp_perusahaan || '',
  hasCompanyNpwpFile: Boolean(p.dokumen?.has_file_npwp_perusahaan),
});

const resolveDocNumbers = (form, saved) => {
  const useSaved = form.useSavedData !== false;

  if (form.bookingType === 'company') {
    const npwp = useSaved
      ? saved.companyNpwpNumber || saved.npwpNumber
      : form.companyNpwpNumber;
    return { no_ktp: null, no_npwp: npwp || null };
  }

  return {
    no_ktp: (useSaved ? saved.ktpNumber : form.ktpNumber) || null,
    no_npwp: (useSaved ? saved.npwpNumber : form.npwpNumber) || null,
  };
};


export default function ProdukBooking() {
  const location = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();

  const isAdmin = location.state?.isAdmin || false; 
  const existingOrderId = location.state?.orderId;

  const [paymentProof, setPaymentProof] = useState(null);
  const [isSubmittingPayment, setIsSubmittingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const { currentStep, nextStep, prevStep, goToStep } = useMultiStep(3);
  const [rejectReason] = useState('Produk tidak relevan');

  const [existingBooking, setExistingBooking] = useState(null);
  const [fetchingDetail, setFetchingDetail] = useState(false);

  const [bookingStatus, setBookingStatus] = useState(
    location.state?.bookingStatus || 'review'
  );

  const [bookingResult, setBookingResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFinishOrder = async () => {
    if (!existingOrderId) return false;

    setIsSubmitting(true);

    try {
      await selesaikanPengajuanApi(existingOrderId);
      setBookingStatus('finished');
      return true;
    } catch (error) {
      alert(error.response?.data?.message || 'Gagal menyelesaikan pesanan.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const [sudahMengulas, setSudahMengulas] = useState(false);

  const [ulasanTerkirim, setUlasanTerkirim] = useState(null);

  useEffect(() => {
    if (!existingOrderId) return;
    apiClient
      .get(`/pengajuan-layanan/${existingOrderId}/ulasan`)
      .then((res) => {
        if (res.data?.data) {
          setUlasanTerkirim(res.data.data);
          setSudahMengulas(true);
        }
      })
      .catch(() => {});
  }, [existingOrderId]);

  const handleSubmitRating = async ({ rating, review }) => {
    if (!existingOrderId) return;
    try {
      const res = await apiClient.post(`/pengajuan-layanan/${existingOrderId}/ulasan`, {
        rating,
        komentar: review?.trim() || null,
      });
      setUlasanTerkirim(res.data?.data || { rating, komentar: review?.trim() || null });
      setSudahMengulas(true);
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal mengirim ulasan.');
    }
  };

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
        
        // Admin dipaksa ke 'review', kecuali pembayaran sedang menunggu verifikasi
        const nextStatus = bookingStatusFrom(data.status_pengajuan);
        if (isAdmin && nextStatus !== 'verifying') {
          setBookingStatus('review');
        } else {
          setBookingStatus(nextStatus);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => { if (alive) setFetchingDetail(false); });

    return () => { alive = false; };
  }, [existingOrderId, isAdmin, goToStep]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  const [savedDocuments, setSavedDocuments] = useState({});

  useEffect(() => {
    if (isAdmin) return;
    let alive = true;
    apiClient
      .get('/pemesan/profil')
      .then((res) => {
        if (alive) setSavedDocuments(mapSavedDocuments(res.data.data));
      })
      .catch((err) => console.error(err));
    return () => { alive = false; };
  }, [isAdmin]);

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
      const docNumbers = resolveDocNumbers(formData, savedDocuments);

      const payload = {
        keterangan: formData.additionalRequests || null,
        tipe_pemesan: formData.bookingType || null,
        no_ktp: docNumbers.no_ktp,
        no_npwp: docNumbers.no_npwp,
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

      return true;
    } catch (error) {
      alert(error.response?.data?.message || 'Gagal membuat booking.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitPayment = async () => {
    if (!paymentProof || !existingOrderId || isSubmittingPayment) return false;

    setIsSubmittingPayment(true);
    setPaymentError('');

    try {
      const body = new FormData();
      body.append('bukti_pembayaran', paymentProof);

      await apiClient.post(
        `/pengajuan-layanan/${existingOrderId}/bukti-pembayaran`,
        body,
        { headers: { 'Content-Type': 'multipart/form-data' } },
      );

      return true;
    } catch (err) {
      console.error('Gagal kirim bukti:', err.response?.data || err.message);

      setPaymentError(
        err.response?.data?.message ||
          'Gagal mengirim bukti pembayaran. Silakan coba lagi.',
      );

      return false;
    } finally {
      setIsSubmittingPayment(false);
    }
  };

  const handleVerifikasiPembayaran = async (status, catatan = null) => {
    const paymentId = existingBooking?.pembayaran?.id_pembayaran;

    if (!paymentId || isSubmitting) return false;
    if (status === 'Ditolak' && !catatan?.trim()) return false;

    setIsSubmitting(true);

    try {
      await apiClient.patch(`/admin/pembayaran/${paymentId}/verifikasi`, {
        status_verifikasi: status,
        catatan,
      });

      return true;
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal memverifikasi pembayaran.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAdminVerifikasi = async (status) => {
    if (!existingOrderId) return false;

    setIsSubmitting(true);

    try {
      await verifikasiPengajuanApi(existingOrderId, {
        status_pengajuan: status,
        catatan_verifikasi: status === 'Ditolak' ? 'Produk tidak tersedia' : null,
      });

      return true;
    } catch (error) {
      alert(error.response?.data?.message || 'Gagal memverifikasi pengajuan.');
      return false;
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
    availabilityData: produk.availabilityData ?? {},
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
          completedStep={currentStep === 3 && ['approved', 'verifying', 'cancelled', 'pending', 'finished'].includes(bookingStatus) ? 3 : 0}
        />
      )}

      <div className={styles.checkoutGrid}>
        <div className={styles.leftColumn}>
          {/* 👇 SEMBUNYIIN STEP 1 & 2 KALAU ADMIN */}
          {!isAdmin && currentStep === 1 && (
            <BookingStep1Form produk={produkBookingData} formData={formData} onNext={handleStepNext} />
          )}

          {!isAdmin && currentStep === 2 && (
            <BookingStep2Document formData={formData} onPrev={prevStep} onNext={handleStepNext} savedDocuments={savedDocuments} />
          )}

          {/* 👇 KALAU ADMIN, LANGSUNG TAMPILIN STEP 3 (REVIEW) */}
          {(currentStep === 3 || isAdmin) && (
            <BookingStep3Review
              produk={produkBookingData}
              formData={reviewFormData}
              bookingResult={existingBooking || bookingResult}
              bookingStatus={bookingStatus} 
              paymentProof={paymentProof}
              onSubmitPayment={handleSubmitPayment}
              proofUrl={existingBooking?.pembayaran?.bukti_pembayaran || null}
              onVerifyPayment={isAdmin ? handleVerifikasiPembayaran : undefined}
              // onFinish={!isAdmin ? handleFinishOrder : undefined}
              isSubmittingPayment={isSubmittingPayment}
              paymentError={paymentError}
              onUploadProof={setPaymentProof}
              onGoToStep={goToStep}
              onPrev={prevStep}
              onSubmit={isAdmin ? () => handleAdminVerifikasi('Disetujui') : handleSubmitBooking}
              onReject={isAdmin ? () => handleAdminVerifikasi('Ditolak') : undefined}
              isSubmitting={isSubmitting}
              isAdmin={isAdmin}
              savedDocuments={savedDocuments}
              orderId={existingOrderId}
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
            onSubmitRating={handleSubmitRating}
            sudahMengulas={sudahMengulas}
            ulasan={ulasanTerkirim}
            isPaid={existingBooking?.pembayaran?.status_verifikasi === 'Lunas'}
            isAdmin={isAdmin}
            onBack={() => navigate(-1)}
          />
        </div>
      </div>
    </div>
  );
}