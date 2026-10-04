import { useEffect, useState } from 'react';
import Stepper from '@/components/ui/Stepper/Stepper';
import RoomBookingSummary from '@/features/room/components/RoomBookingSummary/RoomBookingSummary';
import BookingStep1Form from '@/features/room/components/BookingStep1Form/BookingStep1Form';
import styles from './RoomBooking.module.css';

const STEP_LABELS = ['Detail Booking', 'Dokumen', 'Add-ons', 'Review'];

const mockRoomBooking = {
  name: 'Nama Ruangan',
  type: 'Ruang Rapat',
  capacity: '10',
  price: 'Rp 550.000',
  image: '/src/assets/images/room-image.png',
};

export default function RoomBooking() {
  const [currentStep, setCurrentStep] = useState(1);
  const [promoCode, setPromoCode] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    bookingDate: '',
    checkInTime: '',
    checkOutTime: '',
    session: '',
    purpose: '',
    participants: '',
    marketingCode: '',
    additionalRequests: '',
  });

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep((prev) => prev + 1);
    }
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
              formData={formData}
              onChange={handleFormChange}
              onNext={handleNextStep}
            />
          )}

          {/* {currentStep === 2 && (
            <CheckoutStep2Payment
              onBack={() => setCurrentStep(1)}
              onNext={() => setCurrentStep(3)}
            />
          )} */}

          {/* {currentStep === 3 && (
            <CheckoutStep3Success
              onCheckOrder={() => alert('Membuka halaman histori pesanan...')}
              onCancelOrder={() => alert('Menampilkan modal konfirmasi pembatalan')}
              onReorder={() => alert('Memproses pemesanan ulang...')}
            />
          )} */}
        </div>

        <div className={styles.rightColumn}>
          <RoomBookingSummary room={mockRoomBooking} />
        </div>
      </div>
    </div>
  );
}
