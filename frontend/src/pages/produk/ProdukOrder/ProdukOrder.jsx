import { useEffect, useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Megaphone } from 'lucide-react';
import useMultiStep from '@/hooks/useMultiStep';
import { ROUTES } from '@/constants/routes.constants';

import Stepper from '@/components/ui/Stepper/Stepper';
import ProdukOrderSummary from '@/features/produk/components/purchase/ProdukOrderSummary/ProdukOrderSummary';
import OrderStep1Form from '@/features/produk/components/purchase/OrderStep1Form/OrderStep1Form';
import OrderStep2Payment from '@/features/produk/components/purchase/OrderStep2Payment/OrderStep2Payment';
import OrderStep3Success from '@/features/produk/components/purchase/OrderStep3Success/OrderStep3Success';
import {
  shippingOptions,
  paymentOptions,
} from '@/features/produk/components/purchase/OrderStep1Form/OrderStep1Form';
import styles from './ProdukOrder.module.css';

const STEP_LABELS = ['Data Pesanan', 'Pembayaran', 'Selesai'];

const mockProdukOrder = {
  name: 'Flipper Zero',
  price: 'Rp 550.000',
  image: '/src/assets/images/produk-image.png',
};

export default function ProdukOrder() {
  const navigate = useNavigate();
  const orderFormRef = useRef(null);
  const location = useLocation();
  const isAdmin = location.state?.isAdmin ?? false;
  const isDirektur = location.state?.isDirektur ?? false;
  const [promoCode, setPromoCode] = useState('');
  const [paymentProof, setPaymentProof] = useState(null);

  const quantity = location.state?.quantity ?? 1;

  const unitPrice = 550000;
  const shippingFee = 15000;
  const discount = 15000;

  const subtotal = unitPrice * quantity;
  const total = subtotal + shippingFee - discount;

  const formatRupiah = (value) => `Rp ${value.toLocaleString('id-ID')}`;

  const produkOrder = {
    ...mockProdukOrder,
    quantity,
  };

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    province: '',
    city: '',
    district: '',
    postalCode: '',
    notes: '',
    shippingMethod: '',
    paymentMethod: '',
  });

  const [orderMetadata] = useState(() => {
    const now = new Date();
    const orderId = `BRG-${now.getFullYear()}-${Date.now()
      .toString()
      .slice(-6)}`;

    return {
      orderId,
      bookingNumber: orderId,
      orderDate: now.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
  });

  const { currentStep, nextStep, prevStep, resetSteps } = useMultiStep(3);
  const [rejectReason, setRejectReason] = useState('Produk tidak relevan');

  const [bookingStatus, setBookingStatus] = useState(
    location.state?.bookingStatus || 'pending'
  ); // 'pending' | 'approved'

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  const handleNewOrder = () => {
    resetSteps();
  };

  const handleNext = () => {
    const values = orderFormRef.current?.validateForm();

    if (!values) return;

    setFormData(values);
    nextStep();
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
            <OrderStep1Form ref={orderFormRef} formData={formData} />
          )}

          {currentStep === 2 && (
            <OrderStep2Payment
              vaDetails={{
                totalBill: formatRupiah(total),
                paymentMethod: formData.paymentMethod,
                shippingMethod: formData.shippingMethod,
              }}
              paymentProof={paymentProof}
              onUploadProof={setPaymentProof}
              onBack={prevStep}
              onNext={nextStep}
            />
          )}

          {currentStep === 3 && (
            <OrderStep3Success
              orderDetails={{
                ...orderMetadata,
                paymentMethod:
                  paymentOptions.find(
                    (item) => item.value === formData.paymentMethod
                  )?.title || '-',

                shippingMethod:
                  shippingOptions.find(
                    (item) => item.value === formData.shippingMethod
                  )?.title || '-',

                recipientName: formData.fullName,
                recipientPhone: formData.phone,
                shippingAddress: [
                  formData.address,
                  formData.district,
                  formData.city,
                  formData.province,
                  formData.postalCode,
                ]
                  .filter(Boolean)
                  .join(', '),
                notes: formData.notes.trim() || '-',
              }}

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
            produk={produkOrder}
            promoCode={promoCode}
            onPromoChange={setPromoCode}
            onApplyPromo={() => alert(`Memproses promo: ${promoCode}`)}
            subtotal={formatRupiah(subtotal)}
            shippingFee={formatRupiah(shippingFee)}
            discount={formatRupiah(-discount)}
            total={formatRupiah(total)}
            showPromo={currentStep === 1}
            onNext={currentStep === 1 ? handleNext : null}
          />
        </div>
      </div>
    </div>
  );
}
