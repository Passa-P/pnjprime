import { useState } from 'react';
import Stepper from '@/components/ui/Stepper/Stepper';
import ProductOrderSummary from '@/features/product/components/ProductOrderSummary/ProductOrderSummary';
import CheckoutStep1Form from '@/features/product/components/CheckoutStep1Form/CheckoutStep1Form';
import styles from './ProductCheckout.module.css';

const STEP_LABELS = ['Data Pesanan', 'Pembayaran', 'Selesai'];

const mockProductOrder = {
  name: 'Flipper Zero',
  quantity: 1,
  price: 'Rp 550.000',
  image: '/src/assets/images/product-image.png',
};

export default function ProductCheckout() {
  const [currentStep, setCurrentStep] = useState(1);
  const [promoCode, setPromoCode] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    province: 'DKI Jakarta',
    city: 'Jakarta',
    district: 'Pasar Baru',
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
      <div className={styles.checkoutGrid}>
        <div className={styles.leftColumn}>
          <Stepper steps={STEP_LABELS} currentStep={currentStep} />

          {currentStep === 1 && (
            <CheckoutStep1Form
              formData={formData}
              onChange={handleFormChange}
            />
          )}

          {currentStep === 2 && (
            <div className={styles.placeholderStep}>
              [CheckoutStep2Payment Here]
            </div>
          )}

          {currentStep === 3 && (
            <div className={styles.placeholderStep}>
              [CheckoutStep3Success Here]
            </div>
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
            onNext={currentStep === 1 ? handleNextStep : null}
          />
        </div>
      </div>
    </div>
  );
}
