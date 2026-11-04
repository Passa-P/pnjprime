import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Megaphone } from 'lucide-react';
import useMultiStep from '@/hooks/useMultiStep';

import Stepper from '@/components/ui/Stepper/Stepper';
import ProdukBookingSummary from '@/features/produk/components/booking/ProdukBookingSummary/ProdukBookingSummary';
import BookingStep1Form from '@/features/produk/components/booking/BookingStep1Form/BookingStep1Form';
import BookingStep2Document from '@/features/produk/components/booking/BookingStep2Document/BookingStep2Document';
import BookingStep3Review from '@/features/produk/components/booking/BookingStep3Review/BookingStep3Review';
import styles from './ProdukBooking.module.css';

const STEP_LABELS = ['Detail Booking', 'Dokumen', 'Review'];

const mockProdukBooking = {
  name: 'Nama Produk',
  type: 'Jenis Produk',
  price: 'Rp 550.000',
  image: '/src/assets/images/produk-pengujian-image.png',
};

const savedDocuments = {
  companyNpwpNumber: '12.345.678.9-012.000',
  hasCompanyNpwpFile: true,

  ktpNumber: '5555555555555555',
  hasKtpFile: true,

  npwpNumber: '55.555.555.5-555.555',
  hasNpwpFile: true,
};

export default function ProdukBooking() {
  const location = useLocation();
  const [paymentProof, setPaymentProof] = useState(null);
  const { currentStep, nextStep, prevStep, goToStep } = useMultiStep(3);
  const [rejectReason, setRejectReason] = useState('Produk tidak relevan');

  const [bookingStatus, setBookingStatus] = useState(
    location.state?.bookingStatus || 'approved'
  ); // 'review' | 'pending' | 'approved' | 'cancelled'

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
    bookingNumber: 'BKG-2026-0081',
    orderDate: new Date().toISOString(),
  });

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmitBooking = () => {
    setFormData((prev) => ({
      ...prev,
      bookingNumber: 'BKG-2026-0081',
      orderDate: new Date().toISOString(),
    }));

    setBookingStatus('pending');
  };

  const handleStepNext = (stepData) => {
    setFormData((prev) => ({
      ...prev,
      ...stepData,
    }));

    nextStep();
  };

  return (
    <div className={styles.pageWrapper}>
      {bookingStatus === 'cancelled' && (
        <div className={styles.cancelledAlertBanner}>
          <div className={styles.alertIconWrapper}>
            <Megaphone size={18} />
          </div>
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
        completedStep={
          currentStep === 3 &&
          (bookingStatus === 'approved' || bookingStatus === 'cancelled')
            ? 3
            : 0
        }
      />

      <div className={styles.checkoutGrid}>
        <div className={styles.leftColumn}>
          {currentStep === 1 && (
            <BookingStep1Form
              produk={mockProdukBooking}
              formData={formData}
              onNext={handleStepNext}
            />
          )}

          {currentStep === 2 && (
            <BookingStep2Document
              formData={formData}
              onPrev={prevStep}
              onNext={handleStepNext}
              savedDocuments={savedDocuments}
            />
          )}

          {currentStep === 3 && (
            <BookingStep3Review
              produk={mockProdukBooking}
              formData={formData}
              savedDocuments={savedDocuments}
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
            produk={mockProdukBooking}
            selectedAddons={formData.selectedAddons}
            showAddons={currentStep >= 3}
          />
        </div>
      </div>
    </div>
  );
}
