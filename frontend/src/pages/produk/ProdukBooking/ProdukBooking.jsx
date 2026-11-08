import { useEffect, useState } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { Megaphone, AlertCircle } from 'lucide-react';
import useMultiStep from '@/hooks/useMultiStep';
import { ROUTES } from '@/constants/routes.constants';

import Stepper from '@/components/ui/Stepper/Stepper';
import ProdukBookingSummary from '@/features/produk/components/booking/ProdukBookingSummary/ProdukBookingSummary';
import BookingStep1Form from '@/features/produk/components/booking/BookingStep1Form/BookingStep1Form';
import BookingStep2Document from '@/features/produk/components/booking/BookingStep2Document/BookingStep2Document';
import BookingStep3Review from '@/features/produk/components/booking/BookingStep3Review/BookingStep3Review';

// 👇 IMPORT API
import useCatalogDetail from '@/features/catalog/hooks/useCatalogDetail';
import { getProductDetailApi } from '@/features/catalog/services/catalogService';

import styles from './ProdukBooking.module.css';

const STEP_LABELS = ['Detail Booking', 'Dokumen', 'Review'];

// Fallback dokumen (karena di DB belum tentu ada, ini bisa lo hapus nanti kalo udah ada API profil)
const defaultSavedDocuments = {
  companyNpwpNumber: '',
  hasCompanyNpwpFile: false,
  ktpNumber: '',
  hasKtpFile: false,
  npwpNumber: '',
  hasNpwpFile: false,
};

export default function ProdukBooking() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams(); // 👈 Ambil ID Produk dari URL

  const [paymentProof, setPaymentProof] = useState(null);
  const { currentStep, nextStep, prevStep, goToStep } = useMultiStep(3);
  const [rejectReason] = useState('Produk tidak relevan');

  const [bookingStatus, setBookingStatus] = useState(
    location.state?.bookingStatus || 'approved'
  );

  // 👇 TARIK DATA PRODUK DARI DATABASE
  const { item: produk, loading } = useCatalogDetail(getProductDetailApi, id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  const [formData, setFormData] = useState({
    bookingNumber: '',
    fullName: '',
    email: '',
    bookingDate: '',
    orderDate: '',
    bookingTime: '',
    returnTime: '',
    purpose: '',
    marketingCode: '',
    additionalRequests: '',
    bookingType: '',
    useSavedData: true,
    ktpNumber: '',
    npwpNumber: '',
    companyNpwpNumber: '',
    selectedAddons: [],
    totalPrice: 0,
  });

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmitBooking = () => {
    setFormData((prev) => ({
      ...prev,
      bookingNumber: `BKG-${new Date().getFullYear()}-${Date.now().toString().slice(-6)}`,
      orderDate: new Date().toISOString(),
    }));
    setBookingStatus('pending');
  };

  const handleStepNext = (stepData) => {
    setFormData((prev) => ({ ...prev, ...stepData }));
    nextStep();
  };

  // 👇 TAMPILAN LOADING
  if (loading) {
    return <div style={{ padding: '5rem', textAlign: 'center' }}>Memuat data produk...</div>;
  }

  // 👇 TAMPILAN JIKA PRODUK TIDAK DITEMUKAN
  if (!produk) {
    return <div style={{ padding: '5rem', textAlign: 'center' }}>Produk tidak ditemukan.</div>;
  }

  // 👇 CEK JIKA PRODUK INI ADALAH BARANG JUAL (ORDER)
  const isProdukOrder = produk.offeringsType === 'productOrder';

  if (isProdukOrder) {
    return (
      <div style={{ padding: '5rem 2rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <AlertCircle size={48} color="#FFA500" style={{ margin: '0 auto 1rem' }} />
        <h2>Produk Ini Bukan Untuk Disewa</h2>
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          Produk yang Anda pilih adalah <b>Produk Unggulan (Jual)</b>. Silakan lakukan pembelian melalui halaman yang sesuai.
        </p>
        <button 
          onClick={() => navigate(`/produk/${id}/pemesanan`)}
          style={{ padding: '12px 24px', backgroundColor: '#FFDF20', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
        >
          Pindah ke Halaman Pembelian
        </button>
      </div>
    );
  }

  // 👇 SESUAIKAN FORMAT PRODUK UNTUK KOMPONEN
  const produkBookingData = {
    name: produk.name,
    type: produk.category || produk.type,
    price: produk.price,
    image: produk.gallery?.[0] || produk.image,
  };

  return (
    <div className={styles.pageWrapper}>
      {bookingStatus === 'cancelled' && (
        <div className={styles.cancelledAlertBanner}>
          <div className={styles.alertIconWrapper}><Megaphone size={18} /></div>
          <div className={styles.alertContent}>
            <h4>Pesanan Ditolak Admin!</h4>
            <p>Pesan : {rejectReason}</p>
          </div>
        </div>
      )}

      <Stepper
        className={styles.stepperWrapper}
        steps={STEP_LABELS}
        currentStep={currentStep}
        completedStep={currentStep === 3 && (bookingStatus === 'approved' || bookingStatus === 'cancelled') ? 3 : 0}
      />

      <div className={styles.checkoutGrid}>
        <div className={styles.leftColumn}>
          {currentStep === 1 && (
            <BookingStep1Form
              produk={produkBookingData} // 👈 DATA ASLI DARI DB
              formData={formData}
              onNext={handleStepNext}
            />
          )}

          {currentStep === 2 && (
            <BookingStep2Document
              formData={formData}
              onPrev={prevStep}
              onNext={handleStepNext}
              savedDocuments={defaultSavedDocuments} // 👈 Nanti ganti pakai data profil user
            />
          )}

          {currentStep === 3 && (
            <BookingStep3Review
              produk={produkBookingData} // 👈 DATA ASLI DARI DB
              formData={formData}
              savedDocuments={defaultSavedDocuments}
              bookingStatus={bookingStatus}
              paymentProof={paymentProof}
              onUploadProof={setPaymentProof}
              onGoToStep={goToStep}
              onPrev={prevStep}
              onSubmit={handleSubmitBooking}
            />
          )}
        </div>

        <div className={styles.rightColumn}>
          <ProdukBookingSummary
            produk={produkBookingData} // 👈 DATA ASLI DARI DB
            selectedAddons={formData.selectedAddons}
            showAddons={currentStep >= 3}
          />
        </div>
      </div>
    </div>
  );
}