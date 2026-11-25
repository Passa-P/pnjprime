import { forwardRef, useImperativeHandle, useState, useEffect } from 'react';
import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import RadioCard from '@/components/ui/RadioCard/RadioCard';
import Card from '@/components/ui/Card/Card';
import Alert from '@/components/ui/Alert/Alert';
import useForm from '@/hooks/useForm';
import { validateRequired, validatePhone } from '@/utils/validators';
import { getShippingMethodsApi, getUserProfileApi } from '@/features/catalog/services/catalogService';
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
  { formData, statusKetersediaan = 'ready', paymentOptionsList = [] }, 
  ref
) {
  const { formData: values, errors, handleChange, handleBlur, validate } = useForm(formData, validators);
  const [shippingOptions, setShippingOptions] = useState([]);
  const [loadingShipping, setLoadingShipping] = useState(true);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const user = await getUserProfileApi();
        if (user) {
          handleChange('fullName', user.nama_user || '');
          handleChange('phone', user.no_telp || '');
          handleChange('email', user.email || '');
          handleChange('address', user.alamat || '');
        }
      } catch (error) {
        console.error("Gagal ambil data user:", error);
      }
    };
    fetchUserProfile();
  }, []);

  useEffect(() => {
    const fetchShipping = async () => {
      try {
        const data = await getShippingMethodsApi();
        const mappedOptions = data.map((item) => ({
          value: Number(item.id_metode_pengiriman), // 👈 KONVERSI KE ANGKA
          title: item.nama_kurir || 'Metode Pengiriman',
        }));
        setShippingOptions(mappedOptions);
      } catch (error) {
        console.error("Gagal ambil metode pengiriman:", error);
      } finally {
        setLoadingShipping(false);
      }
    };
    fetchShipping();
  }, []);

  useImperativeHandle(ref, () => ({
    validateForm: () => {
      if (!validate()) return null;
      const selectedShipping = shippingOptions.find(opt => opt.value === values.shippingMethod);
      const selectedPayment = paymentOptionsList.find(opt => opt.value === values.paymentMethod);

      return {
        ...values,
        shippingMethodId: values.shippingMethod, // 👈 ID angka
        paymentMethodId: values.paymentMethod,   // 👈 ID angka
        shippingMethod: selectedShipping ? selectedShipping.title : values.shippingMethod,
        paymentMethod: selectedPayment ? selectedPayment.title : values.paymentMethod,
      };
    },
  }));

  return (
    <div className={styles.stepContainer}>
      <Card variant="noBorder" className={styles.sectionCard}>
        <h2>Detail Pesanan</h2>
        <div className={styles.inputsGrid}>
          <Input label="Nama lengkap" name="fullName" value={values.fullName} disabled style={{ backgroundColor: '#f5f5f5' }} />
          <Input label="No Telepon / Whatsapp" name="phone" value={values.phone} disabled style={{ backgroundColor: '#f5f5f5' }} />
          <div className={styles.fullRow}>
            <Input label="Email" name="email" value={values.email} disabled style={{ backgroundColor: '#f5f5f5' }} />
          </div>
          <div className={styles.fullRow}>
            <Textarea label="Alamat Lengkap" name="address" value={values.address} disabled style={{ backgroundColor: '#f5f5f5' }} />
          </div>
          <Input label="Kode Pos" name="postalCode" value={values.postalCode} onChange={(e) => handleChange('postalCode', e.target.value.replace(/\D/g, ''))} onBlur={() => handleBlur('postalCode')} error={errors.postalCode} required />
          <Input label="Catatan" name="notes" value={values.notes} onChange={(e) => handleChange('notes', e.target.value)} />
        </div>
      </Card>

      <Card variant="noBorder" className={styles.sectionCard}>
        <h2>Pilih Metode Pengiriman</h2>
        {loadingShipping ? <p>Memuat...</p> : (
          <RadioCard name="shipping" options={shippingOptions} selectedValue={values.shippingMethod} onChange={(value) => handleChange('shippingMethod', value)} />
        )}
        {errors.shippingMethod && <Alert type="error">{errors.shippingMethod}</Alert>}
      </Card>

      <Card variant="noBorder" className={styles.sectionCard}>
        <h2>Metode Pembayaran</h2>
        <div style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
          {/pre/i.test(statusKetersediaan) ? <span><b>Pre-Order:</b> Pembayaran manual via Transfer Bank.</span> : <span><b>Ready Stock:</b> Pembayaran otomatis via Payment Gateway (VA).</span>}
        </div>
        <RadioCard name="payment" options={paymentOptionsList} selectedValue={values.paymentMethod} onChange={(value) => handleChange('paymentMethod', value)} />
        {errors.paymentMethod && <Alert type="error">{errors.paymentMethod}</Alert>}
      </Card>
    </div>
  );
});
export default OrderStep1Form;