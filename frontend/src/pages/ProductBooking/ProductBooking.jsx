import { useEffect, useState } from 'react';
import Stepper from '@/components/ui/Stepper/Stepper';
import ProductBookingSummary from '@/features/product/components/ProductBookingSummary/ProductBookingSummary';
import BookingStep1Form from '@/features/product/components/BookingStep1Form/BookingStep1Form';
import BookingStep2Document from '@/features/product/components/BookingStep2Document/BookingStep2Document';
import BookingStep3Addons from '@/features/room/components/BookingStep3Addons/BookingStep3Addons';
import BookingStep4Review from '@/features/room/components/BookingStep4Review/BookingStep4Review';
import styles from './ProductBooking.module.css';

const STEP_LABELS = ['Detail Booking', 'Dokumen', 'Review'];

const mockProductBooking = {
  name: 'Nama Produk',
  type: 'Jenis Produk',
  capacity: '10',
  price: 'Rp 550.000',
  image: '/src/assets/images/product-image.png',
};

export default function ProductBooking() {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingStatus, setBookingStatus] = useState('review'); // 'review' | 'pending' | 'approved'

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
    selectedAddons: [],
    totalPrice: 0,
  });

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleGoToStep = (step) => {
    setCurrentStep(step);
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
              onNext={handleNextStep}
            />
          )}

          {currentStep === 2 && (
            <BookingStep2Document
              formData={formData}
              onChange={handleFormChange}
              onPrev={handlePrevStep}
              onNext={handleNextStep}
            />
          )}

          {currentStep === 3 && (
            <BookingStep3Addons
              formData={formData}
              onChange={handleFormChange}
              onPrev={handlePrevStep}
              onNext={handleNextStep}
            />
          )}

          {currentStep === 4 && (
            <BookingStep4Review
              room={mockProductBooking}
              formData={formData}
              bookingStatus={bookingStatus}
              onGoToStep={handleGoToStep}
              onPrev={handlePrevStep}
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
