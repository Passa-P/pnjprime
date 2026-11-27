import { forwardRef, useImperativeHandle } from 'react';
import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import RadioCard from '@/components/ui/RadioCard/RadioCard';
import Card from '@/components/ui/Card/Card';
import Alert from '@/components/ui/Alert/Alert';
import useForm from '@/hooks/useForm';
import useRegions from '@/hooks/useRegions';
import { validateRequired, validatePhone } from '@/utils/validators';
import styles from './OrderStep1Form.module.css';

// export const paymentOptions = [
//   { value: 1, title: 'Transfer Bank Manual', subtitle: 'Instruksi manual' }, // 👈 ID 1
//   { value: 7, title: 'Payment Gateway (QRIS)', subtitle: 'Pembayaran otomatis' }, // 👈 ID 7
// ];

function RegionSelect({
  label,
  placeholder,
  options,
  loading,
  value,
  onChange,
  onBlur,
  disabled,
  error,
}) {
  return (
    <label className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      <select
        className={styles.select}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        disabled={disabled || loading}
      >
        <option value="">{loading ? 'Memuat...' : placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error && <small className={styles.fieldError}>{error}</small>}
    </label>
  );
}

const validators = {
  fullName: (data) => validateRequired(data.fullName, 'Nama lengkap'),
  phone: (data) => validatePhone(data.phone, 'Nomor telepon'),
  email: (data) => validateRequired(data.email, 'Email'),
  address: (data) => validateRequired(data.address, 'Alamat lengkap'),
  provinceId: (data) => validateRequired(data.provinceId, 'Provinsi'),
  regencyId: (data) => validateRequired(data.regencyId, 'Kota/Kabupaten'),
  districtId: (data) => validateRequired(data.districtId, 'Kecamatan'),
  postalCode: (data) => validateRequired(data.postalCode, 'Kode pos'),
  shippingMethod: (data) => validateRequired(data.shippingMethod, 'Metode pengiriman'),
  paymentMethod: (data) => validateRequired(data.paymentMethod, 'Metode pembayaran'),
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
  handleChangeMany,
  handleBlur,
  validate,
} = useForm(formData, activeValidators);

const { provinces, regencies, districts } = useRegions({
  provinceId: values.provinceId,
  regencyId: values.regencyId,
});

const nameOf = (list, id) => list.find((o) => o.value === id)?.label ?? '';

const handleProvinceChange = (value) =>
  handleChangeMany({ provinceId: value, regencyId: '', districtId: '' });

const handleRegencyChange = (value) =>
  handleChangeMany({ regencyId: value, districtId: '' });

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
        provinceName: nameOf(provinces.options, values.provinceId),
        regencyName: nameOf(regencies.options, values.regencyId),
        districtName: nameOf(districts.options, values.districtId),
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
              value={values.address ?? ''}
              onChange={(e) => handleChange('address', e.target.value)}
              onBlur={() => handleBlur('address')}
              error={errors.address}
              required
            />
          </div>

          <div className={styles.regionRow}>
            <RegionSelect
              label="Provinsi"
              placeholder="Pilih provinsi"
              options={provinces.options}
              loading={provinces.loading}
              value={values.provinceId}
              onChange={handleProvinceChange}
              onBlur={() => handleBlur('provinceId')}
              error={errors.provinceId}
            />
            <RegionSelect
              label="Kota / Kabupaten"
              placeholder="Pilih kota / kabupaten"
              options={regencies.options}
              loading={regencies.loading}
              value={values.regencyId}
              onChange={handleRegencyChange}
              onBlur={() => handleBlur('regencyId')}
              disabled={!values.provinceId}
              error={errors.regencyId}
            />
            <RegionSelect
              label="Kecamatan"
              placeholder="Pilih kecamatan"
              options={districts.options}
              loading={districts.loading}
              value={values.districtId}
              onChange={(v) => handleChange('districtId', v)}
              onBlur={() => handleBlur('districtId')}
              disabled={!values.regencyId}
              error={errors.districtId}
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
        <h2>Pilih Metode Pembayaran</h2>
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
