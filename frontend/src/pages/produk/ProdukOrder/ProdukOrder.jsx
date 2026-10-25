import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Megaphone } from 'lucide-react';
import useMultiStep from '@/hooks/useMultiStep';
import { ROUTES } from '@/constants/routes.constants';

import Stepper from '@/components/ui/Stepper/Stepper';
import ProdukOrderSummary from '@/features/produk/components/purchase/ProdukOrderSummary/ProdukOrderSummary';
import OrderStep1Form from '@/features/produk/components/purchase/OrderStep1Form/OrderStep1Form';
import OrderStep2Payment from '@/features/produk/components/purchase/OrderStep2Payment/OrderStep2Payment';
import OrderStep3Success from '@/features/produk/components/purchase/OrderStep3Success/OrderStep3Success';
import styles from './ProdukOrder.module.css';

const STEP_LABELS = ['Data Pesanan', 'Pembayaran', 'Selesai'];

const mockProdukOrder = {
  name: 'Flipper Zero',
  quantity: 1,
  price: 'Rp 550.000',
  image: '/src/assets/images/produk-image.png',
};

export default function ProdukOrder() {
  const navigate = useNavigate();
  const location = useLocation();
  const isAdmin = location.state?.isAdmin ?? false;
  const isDirektur = location.state?.isDirektur ?? false;
  const [promoCode, setPromoCode] = useState('');
  const [paymentProof, setPaymentProof] = useState(null);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    province: '',
    city: '',
    district: '',
    postalCode: '',
    notes: '',
  });

  const { currentStep, nextStep, prevStep, resetSteps } = useMultiStep(3);
  const [rejectReason, setRejectReason] = useState('Produk tidak relevan');

  const [bookingStatus, setBookingStatus] = useState(
    location.state?.bookingStatus || 'pending'
  ); // 'pending' | 'approved'

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNewOrder = () => {
    resetSteps();
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.OrderGrid}>
        <div className={styles.leftColumn}>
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
            steps={STEP_LABELS}
            currentStep={currentStep}
            completedStep={
              currentStep === 3 && bookingStatus === 'approved' ? 3 : 0
            }
          />

          {currentStep === 1 && (
            <OrderStep1Form formData={formData} onChange={handleFormChange} />
          )}

          {currentStep === 2 && (
            <OrderStep2Payment
              paymentProof={paymentProof}
              onUploadProof={setPaymentProof}
              onBack={prevStep}
              onNext={nextStep}
            />
          )}

          {currentStep === 3 && (
            <OrderStep3Success
              paymentProof={paymentProof}
              bookingStatus={bookingStatus}
              onCheckOrder={() => navigate(ROUTES.MY_ORDERS)}
              onCancelOrder={() =>
                alert('Menampilkan modal konfirmasi pembatalan')
              }
              onReorder={handleNewOrder}
              isAdmin={isAdmin}
              isDirektur={isDirektur}
              onApproveOrder={() => alert('Pesanan Disetujui')}
              onRejectOrder={() => alert('Pesanan Ditolak')}
            />
          )}
        </div>

        <div className={styles.rightColumn}>
          <ProdukOrderSummary
            produk={mockProdukOrder}
            promoCode={promoCode}
            onPromoChange={setPromoCode}
            onApplyPromo={() => alert(`Memproses promo: ${promoCode}`)}
            subtotal="Rp 550.000"
            shippingFee="Rp 15.000"
            discount="Rp -15.000"
            total="Rp 550.000"
            showPromo={currentStep === 1}
            onNext={currentStep === 1 ? nextStep : null}
          />
        </div>
      </div>
    </div>
  );
}
