import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Megaphone } from 'lucide-react';
import useMultiStep from '@/hooks/useMultiStep';

import Stepper from '@/components/ui/Stepper/Stepper';
import ProductBookingSummary from '@/features/product/components/booking/ProductBookingSummary/ProductBookingSummary';
import BookingStep1Form from '@/features/product/components/booking/BookingStep1Form/BookingStep1Form';
import BookingStep2Document from '@/features/product/components/booking/BookingStep2Document/BookingStep2Document';
import BookingStep3Review from '@/features/product/components/booking/BookingStep3Review/BookingStep3Review';
import styles from './ProductBooking.module.css';

const STEP_LABELS = ['Detail Booking', 'Dokumen', 'Review'];

const mockProductBooking = {
  name: 'Nama Produk',
  type: 'Jenis Produk',
  price: 'Rp 550.000',
  image: '/src/assets/images/product-image.png',
};

export default function ProductBooking() {
  const location = useLocation();
  const [paymentProof, setPaymentProof] = useState(null);
  const { currentStep, nextStep, prevStep, goToStep } = useMultiStep(3);
  const [rejectReason, setRejectReason] = useState('Produk tidak relevan');

  const [bookingStatus, setBookingStatus] = useState(
    location.state?.bookingStatus || 'review'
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
    totalPrice: 1000,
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
      />

      <div className={styles.checkoutGrid}>
        <div className={styles.leftColumn}>
          {currentStep === 1 && (
            <BookingStep1Form
              product={mockProductBooking}
              formData={formData}
              onChange={handleFormChange}
              onNext={nextStep}
            />
          )}

          {currentStep === 2 && (
            <BookingStep2Document
              formData={formData}
              onChange={handleFormChange}
              onPrev={prevStep}
              onNext={nextStep}
            />
          )}

          {currentStep === 3 && (
            <BookingStep3Review
              product={mockProductBooking}
              formData={formData}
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
          <ProductBookingSummary
            product={mockProductBooking}
            selectedAddons={formData.selectedAddons}
            showAddons={currentStep >= 3}
          />
        </div>
      </div>
    </div>
  );
}
