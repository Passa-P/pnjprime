import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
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
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(location.state?.step || 1);
  const [promoCode, setPromoCode] = useState('');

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

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep((prev) => prev + 1);
    }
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
            <OrderStep2Payment
              onBack={() => setCurrentStep(1)}
              onNext={() => setCurrentStep(3)}
            />
          )}

          {currentStep === 3 && (
            <OrderStep3Success
              onCheckOrder={() => alert('Membuka halaman histori pesanan...')}
              onCancelOrder={() =>
                alert('Menampilkan modal konfirmasi pembatalan')
              }
              onReorder={() => alert('Memproses pemesanan ulang...')}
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
            onNext={currentStep === 1 ? handleNextStep : null}
          />
        </div>
      </div>
    </div>
  );
}
