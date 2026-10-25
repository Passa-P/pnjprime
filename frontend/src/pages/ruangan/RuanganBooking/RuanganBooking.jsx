import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Megaphone } from 'lucide-react';
import useMultiStep from '@/hooks/useMultiStep';

import Stepper from '@/components/ui/Stepper/Stepper';
import RuanganBookingSummary from '@/features/ruangan/components/booking/RuanganBookingSummary/RuanganBookingSummary';
import BookingStep1Form from '@/features/ruangan/components/booking/BookingStep1Form/BookingStep1Form';
import BookingStep2Document from '@/features/ruangan/components/booking/BookingStep2Document/BookingStep2Document';
import BookingStep3Addons from '@/features/ruangan/components/booking/BookingStep3Addons/BookingStep3Addons';
import BookingStep4Review from '@/features/ruangan/components/booking/BookingStep4Review/BookingStep4Review';
import styles from './RuanganBooking.module.css';

const STEP_LABELS = ['Detail Booking', 'Dokumen', 'Add-ons', 'Review'];

const mockRuanganBooking = {
  name: 'Nama Ruangan',
  type: 'Ruang Rapat',
  capacity: '10',
  price: 'Rp 550.000',
  image: '/src/assets/images/ruangan-image.png',
};

export default function RuanganBooking() {
  const { currentStep, nextStep, prevStep, goToStep } = useMultiStep(4);
  const location = useLocation();
  const isDirektur = location.state?.isDirektur ?? false;
  const [paymentProof, setPaymentProof] = useState(null);
  const [rejectReason, setRejectReason] = useState('Ruangan tidak tersedia');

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
    checkInTime: '',
    checkOutTime: '',
    session: '',
    purpose: '',
    participants: '',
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
        completedStep={
          currentStep === 4 &&
          (bookingStatus === 'approved' || bookingStatus === 'cancelled')
            ? 4
            : 0
        }
      />

      <div className={styles.checkoutGrid}>
        <div className={styles.leftColumn}>
          {currentStep === 1 && (
            <BookingStep1Form
              ruangan={mockRuanganBooking}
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
            <BookingStep3Addons
              formData={formData}
              onChange={handleFormChange}
              onPrev={prevStep}
              onNext={nextStep}
            />
          )}

          {currentStep === 4 && (
            <BookingStep4Review
              ruangan={mockRuanganBooking}
              formData={formData}
              bookingStatus={bookingStatus}
              paymentProof={paymentProof}
              isDirektur={isDirektur}
              onUploadProof={setPaymentProof}
              onGoToStep={goToStep}
              onPrev={prevStep}
              onSubmit={handleSubmitBooking}
            />
          )}
        </div>

        <div className={styles.rightColumn}>
          <RuanganBookingSummary
            ruangan={mockRuanganBooking}
            selectedAddons={formData.selectedAddons}
            showAddons={currentStep >= 3}
          />
        </div>
      </div>
    </div>
  );
}
