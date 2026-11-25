import { forwardRef, useImperativeHandle } from 'react';
import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import RadioCard from '@/components/ui/RadioCard/RadioCard';
import Card from '@/components/ui/Card/Card';
import Alert from '@/components/ui/Alert/Alert';
import useForm from '@/hooks/useForm';
import { validateRequired, validatePhone } from '@/utils/validators';
import styles from './OrderStep1Form.module.css';

export const paymentOptions = [
  { value: 1, title: 'Transfer Bank Manual', subtitle: 'Instruksi manual' }, // 👈 ID 1
  { value: 7, title: 'Payment Gateway (QRIS)', subtitle: 'Pembayaran otomatis' }, // 👈 ID 7
];

const validators = {
  fullName: (data) => validateRequired(data.fullName, 'Nama lengkap'),
  phone: (data) => validatePhone(data.phone, 'Nomor telepon'),
  email: (data) => validateRequired(data.email, 'Email'),
  address: (data) => validateRequired(data.address, 'Alamat lengkap'),
  postalCode: (data) => validateRequired(data.postalCode, 'Kode pos'),
  shippingMethod: (data) => validateRequired(String(data.shippingMethod), 'Metode pengiriman'),
  paymentMethod: (data) => validateRequired(String(data.paymentMethod), 'Metode pembayaran'),
};

const OrderStep1Form = forwardRef(function OrderStep1Form(
  {
    formData,
    statusKetersediaan = 'ready',
    paymentOptionsList = [],
    isCustom = false,
    shippingOptions = [],
  },
  ref
) {
const activeValidators = isCustom
  ? Object.fromEntries(
      Object.entries(validators).filter(([key]) => key !== 'paymentMethod')
    )
  : validators;

const {
  formData: values,
  errors,
  handleChange,
  handleBlur,
  validate,
} = useForm(formData, activeValidators);

  useImperativeHandle(ref, () => ({
    validateForm: () => {
      if (!validate()) return null;

      const selectedShipping = shippingOptions.find(
        (opt) => opt.value === values.shippingMethod
      );

      const selectedPayment = paymentOptionsList.find(
        (opt) => opt.value === values.paymentMethod
      );

      return {
        ...values,
        shippingMethodId: values.shippingMethod,
        paymentMethodId: isCustom ? null : values.paymentMethod,
        shippingMethod: selectedShipping
          ? selectedShipping.title
          : values.shippingMethod,
        paymentMethod: isCustom
          ? ''
          : selectedPayment
            ? selectedPayment.title
            : values.paymentMethod,
      };
    },
  }));

  return (
    <div className={styles.stepContainer}>
      <Card variant="noBorder" className={styles.sectionCard}>
        <h2>Detail Pesanan</h2>
        <div className={styles.inputsGrid}>
          <Input
            label="Nama lengkap"
            name="fullName"
            value={values.fullName}
            disabled
          />
          <Input
            label="No Telepon / Whatsapp"
            name="phone"
            value={values.phone}
            disabled
          />
          <div className={styles.fullRow}>
            <Input label="Email" name="email" value={values.email} disabled />
          </div>
          <div className={styles.fullRow}>
            <Textarea
              label="Alamat Lengkap"
              name="address"
              value={values.address}
              disabled
            />
          </div>
          <Input
            label="Kode Pos"
            name="postalCode"
            value={values.postalCode}
            onChange={(e) =>
              handleChange('postalCode', e.target.value.replace(/\D/g, ''))
            }
            onBlur={() => handleBlur('postalCode')}
            error={errors.postalCode}
            required
          />
          <Input
            label="Catatan"
            name="notes"
            value={values.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
          />
        </div>
      </Card>

      <Card variant="noBorder" className={styles.sectionCard}>
        <h2>Pilih Metode Pengiriman</h2>
        <RadioCard
          name="shipping"
          options={shippingOptions}
          selectedValue={values.shippingMethod}
          onChange={(value) => handleChange('shippingMethod', value)}
        />
        {errors.shippingMethod && (
          <Alert type="error">{errors.shippingMethod}</Alert>
        )}
      </Card>

    {!isCustom && (
      <Card variant="noBorder" className={styles.sectionCard}>
        <h2>Metode Pembayaran</h2>
        <div className={styles.paymentInfo}>
          {/pre/i.test(statusKetersediaan) ? (
            <span>
              <b>Pre-Order:</b> Pembayaran manual via Transfer Bank.
            </span>
          ) : (
            <span>
              <b>Ready Stock:</b> Pembayaran otomatis via Payment Gateway (VA).
            </span>
          )}
        </div>
        <RadioCard
          name="payment"
          options={paymentOptionsList}
          selectedValue={values.paymentMethod}
          onChange={(value) => handleChange('paymentMethod', value)}
        />
        {errors.paymentMethod && (
          <Alert type="error">{errors.paymentMethod}</Alert>
        )}
      </Card>
    )}
    </div>
  );
});
export default OrderStep1Form;
