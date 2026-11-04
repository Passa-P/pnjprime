import { forwardRef, useImperativeHandle } from 'react';

import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import RadioCard from '@/components/ui/RadioCard/RadioCard';
import Card from '@/components/ui/Card/Card';
import Alert from '@/components/ui/Alert/Alert';

import useForm from '@/hooks/useForm';
import { validateRequired, validatePhone } from '@/utils/validators';

import styles from './OrderStep1Form.module.css';

const provinceOptions = [
  { value: 'dki', label: 'DKI Jakarta' },
  { value: 'jabar', label: 'Jawa Barat' },
  { value: 'jateng', label: 'Jawa Tengah' },
];

const cityOptions = [
  { value: 'jakarta', label: 'Jakarta' },
  { value: 'depok', label: 'Depok' },
  { value: 'bekasi', label: 'Bekasi' },
];

const districtOptions = [
  { value: 'pasar-baru', label: 'Pasar Baru' },
  { value: 'gambir', label: 'Gambir' },
  { value: 'menteng', label: 'Menteng' },
];

export const shippingOptions = [
  {
    value: 'regular',
    title: 'Reguler (JNE / JNT / SiCepat)',
  },
  {
    value: 'express',
    title: 'Express (Go-Send / GrabInstant)',
  },
  {
    value: 'pick-up',
    title: 'PickUp Di Tempat (Ambil Di Tempat)',
  },
];

export const paymentOptions = [
  {
    value: 'bank',
    title: 'Transfer Bank',
    subtitle: 'BCA, Mandiri, BNI, BRI (Verifikasi Otomatis)',
  },
  {
    value: 'ewallet',
    title: 'E-wallet',
    subtitle: 'GoPay, DANA, OVO, Shopeepay',
  },
  {
    value: 'credit',
    title: 'Kartu Kredit / Debit',
    subtitle: 'Visa, Mastercard, JCB (Cicilan 0%)',
  },
];

const validators = {
  fullName: (data) => validateRequired(data.fullName, 'Nama lengkap'),
  phone: (data) => validatePhone(data.phone, 'Nomor telepon'),
  address: (data) => validateRequired(data.address, 'Alamat lengkap'),
  province: (data) => validateRequired(data.province, 'Provinsi'),
  city: (data) => validateRequired(data.city, 'Kota / Kabupaten'),
  district: (data) => validateRequired(data.district, 'Kecamatan'),
  postalCode: (data) => validateRequired(data.postalCode, 'Kode pos'),
  shippingMethod: (data) =>
    validateRequired(data.shippingMethod, 'Metode pengiriman'),
  paymentMethod: (data) =>
    validateRequired(data.paymentMethod, 'Metode pembayaran'),
};

const OrderStep1Form = forwardRef(function OrderStep1Form({ formData }, ref) {
  const {
    formData: values,
    errors,
    handleChange,
    handleBlur,
    validate,
  } = useForm(formData, validators);

  useImperativeHandle(ref, () => ({
    validateForm: () => {
      if (!validate()) return null;

      return values;
    },
  }));

  return (
    <div className={styles.stepContainer}>
      {/* Detail Pesanan */}
      <Card variant="noBorder" className={styles.sectionCard}>
        <h2>Detail Pesanan</h2>

        <div className={styles.inputsGrid}>
          <Input
            label="Nama lengkap"
            name="fullName"
            placeholder="Masukkan nama lengkap"
            value={values.fullName}
            onChange={(e) =>
              handleChange(
                'fullName',
                e.target.value.replace(/[^\p{L}\s]/gu, '')
              )
            }
            onBlur={() => handleBlur('fullName')}
            error={errors.fullName}
            required
          />

          <Input
            label="No Telepon / Whatsapp"
            name="phone"
            placeholder="Masukkan no telepon"
            value={values.phone}
            onChange={(e) =>
              handleChange(
                'phone',
                e.target.value.replace(/[^\d+]/g, '').replace(/(?!^)\+/g, '')
              )
            }
            onBlur={() => handleBlur('phone')}
            error={errors.phone}
            required
          />

          <div className={styles.fullRow}>
            <Textarea
              label="Alamat Lengkap"
              name="address"
              placeholder="Jl. Merdeka II, Kec. Pasar Baru, Blok B, No.3, Jakarta"
              value={values.address}
              onChange={(e) => handleChange('address', e.target.value)}
              onBlur={() => handleBlur('address')}
              error={errors.address}
              required
            />
          </div>

          <div className={styles.dropdownGrid}>
            <Dropdown
              label="Provinsi"
              options={provinceOptions}
              value={values.province}
              placeholder="Pilih Provinsi"
              onChange={(value) => handleChange('province', value)}
              onBlur={() => handleBlur('province')}
              error={errors.province}
              required
            />

            <Dropdown
              label="Kota / Kabupaten"
              options={cityOptions}
              value={values.city}
              placeholder="Pilih Kota"
              onChange={(value) => handleChange('city', value)}
              onBlur={() => handleBlur('city')}
              error={errors.city}
              required
            />

            <Dropdown
              label="Kecamatan"
              options={districtOptions}
              value={values.district}
              placeholder="Pilih Kecamatan"
              onChange={(value) => handleChange('district', value)}
              onBlur={() => handleBlur('district')}
              error={errors.district}
              required
            />
          </div>

          <Input
            label="Kode Pos"
            name="postalCode"
            placeholder="Masukkan kode pos"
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
            placeholder="Ketik sesuatu (opsional)"
            value={values.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
          />
        </div>
      </Card>

      {/* Pengiriman */}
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

      {/* Pembayaran */}
      <Card variant="noBorder" className={styles.sectionCard}>
        <h2>Pilih Metode Pembayaran</h2>

        <RadioCard
          name="payment"
          options={paymentOptions}
          selectedValue={values.paymentMethod}
          onChange={(value) => handleChange('paymentMethod', value)}
        />

        {errors.paymentMethod && (
          <Alert type="error">{errors.paymentMethod}</Alert>
        )}
      </Card>
    </div>
  );
});

export default OrderStep1Form;
