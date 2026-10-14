import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useMultiStep from '@/hooks/useMultiStep';
import { ROUTES } from '@/constants/routes.constants';

import Stepper from '@/components/ui/Stepper/Stepper';
import ProductOrderSummary from '@/features/product/components/purchase/ProductOrderSummary/ProductOrderSummary';
import OrderStep1Form from '@/features/product/components/purchase/OrderStep1Form/OrderStep1Form';
import OrderStep2Payment from '@/features/product/components/purchase/OrderStep2Payment/OrderStep2Payment';
import OrderStep3Success from '@/features/product/components/purchase/OrderStep3Success/OrderStep3Success';
import styles from './ProductOrder.module.css';

const STEP_LABELS = ['Data Pesanan', 'Pembayaran', 'Selesai'];

const mockProductOrder = {
  name: 'Flipper Zero',
  quantity: 1,
  price: 'Rp 550.000',
  image: '/src/assets/images/product-image.png',
};

export default function ProductOrder() {
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState('');

  const { currentStep, nextStep, prevStep, resetSteps } =
    useMultiStep(3);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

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
          <Stepper steps={STEP_LABELS} currentStep={currentStep} />

          {currentStep === 1 && (
            <OrderStep1Form formData={formData} onChange={handleFormChange} />
          )}

          {currentStep === 2 && (
            <OrderStep2Payment onBack={prevStep} onNext={nextStep} />
          )}

          {currentStep === 3 && (
            <OrderStep3Success
              onCheckOrder={() => navigate(ROUTES.MY_ORDERS)}
              onCancelOrder={() =>
                alert('Menampilkan modal konfirmasi pembatalan')
              }
              onReorder={handleNewOrder}
            />
          )}
        </div>

        <div className={styles.rightColumn}>
          <ProductOrderSummary
            product={mockProductOrder}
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
