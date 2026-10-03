import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import RadioCard from '@/components/ui/RadioCard/RadioCard';
import Card from '@/components/ui/Card/Card';

import styles from './CheckoutStep1Form.module.css';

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

const shippingOptions = [
  {
    value: 'regular',
    title: 'Reguler (JNE / JNT / SiCepat)',
    subtitle: 'Estimasi Tiba: 2-3 Hari',
    price: 'Rp 15.000',
  },
  {
    value: 'express',
    title: 'Express (Go-Send / GrabInstant)',
    subtitle: 'Estimasi Tiba: Hari ini 2-5 Jam',
    price: 'Rp 45.000',
  },
];

const paymentOptions = [
  {
    value: 'bank',
    title: 'Transfer Bank',
    subtitle: 'BCA, Mandiri, BNI, BRI (Verifikasi Otomatis)',
  },
  {
    value: 'credit',
    title: 'Kartu Kredit / Debit',
    subtitle: 'Visa, Mastercard, JCB (Cicilan 0%)',
  },
  {
    value: 'ewallet',
    title: 'E-wallet',
    subtitle: 'GoPay, DANA, OVO, Shopeepay',
  },
  {
    value: 'cod',
    title: 'COD (Bayar di Tempat)',
    subtitle: 'Bayar tunai saat kurir tiba di lokasi',
  },
];

export default function CheckoutStep1Form({
  formData,
  onChange,
}) {
  return (
    <div className={styles.stepContainer}>
      {/* Detail Pesanan */}
      <Card
        variant="default"
        className={styles.sectionCard}
      >
        <h3>Detail Pesanan</h3>

        <div className={styles.inputsGrid}>
          <Input
            label="Nama lengkap"
            placeholder="Masukkan nama lengkap"
            value={formData.fullName}
            onChange={(e) =>
              onChange('fullName', e.target.value)
            }
          />

          <Input
            label="No Telepon / Whatsapp"
            placeholder="Masukkan no telepon"
            value={formData.phone}
            onChange={(e) =>
              onChange('phone', e.target.value)
            }
          />

          <div className={styles.fullRow}>
            <Textarea
              label="Alamat Lengkap"
              placeholder="Jl. Merdeka II, Kec. Pasar Baru, Blok B, No.3, Jakarta"
              value={formData.address}
              onChange={(e) =>
                onChange('address', e.target.value)
              }
            />
          </div>

          <div className={styles.dropdownGrid}>
            <Dropdown
              label="Provinsi"
              options={provinceOptions}
              value={formData.province}
              placeholder="Pilih Provinsi"
              onChange={(value) =>
                onChange('province', value)
              }
            />

            <Dropdown
              label="Kota / Kabupaten"
              options={cityOptions}
              value={formData.city}
              placeholder="Pilih Kota"
              onChange={(value) =>
                onChange('city', value)
              }
            />

            <Dropdown
              label="Kecamatan"
              options={districtOptions}
              value={formData.district}
              placeholder="Pilih Kecamatan"
              onChange={(value) =>
                onChange('district', value)
              }
            />
          </div>

          <Input
            label="Kode Pos"
            placeholder="Masukan kode pos"
            value={formData.postalCode}
            onChange={(e) =>
              onChange('postalCode', e.target.value)
            }
          />

          <Input
            label="Catatan"
            placeholder="Ketik Sesuatu"
            value={formData.notes}
            onChange={(e) =>
              onChange('notes', e.target.value)
            }
          />
        </div>
      </Card>

      {/* Pengiriman */}
      <Card
        variant="default"
        className={styles.sectionCard}
      >
        <h3>Pilih Metode Pengiriman</h3>

        <RadioCard
          name="shipping"
          options={shippingOptions}
          selectedValue={formData.shippingMethod}
          onChange={(value) =>
            onChange('shippingMethod', value)
          }
        />
      </Card>

      {/* Pembayaran */}
      <Card
        variant="default"
        className={styles.sectionCard}
      >
        <h3>Pilih Metode Pembayaran</h3>

        <RadioCard
          name="payment"
          options={paymentOptions}
          selectedValue={formData.paymentMethod}
          onChange={(value) =>
            onChange('paymentMethod', value)
          }
        />
      </Card>
    </div>
  );
}