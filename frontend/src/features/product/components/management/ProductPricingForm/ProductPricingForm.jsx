import { PiMoneyWavy } from 'react-icons/pi';
import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import MarginSummaryCard from '@/features/product/components/management/MarginSummaryCard/MarginSummaryCard';

import styles from './ProductPricingForm.module.css';
import { formatRupiah } from '@/utils/formatters';

const rentDurationOptions = [
  { value: '', label: 'Pilih Durasi Sewa' },
  { value: '1', label: '1 Hari' },
  { value: '2', label: '2 Hari' },
  { value: '3', label: '3 Hari' },
  { value: '5', label: '5 Hari' },
  { value: '7', label: '7 Hari' },
  { value: '14', label: '14 Hari' },
  { value: '30', label: '30 Hari' },
];

export default function ProductPricingForm({
  productForm,
  setProductForm,
  variant = 'default',
}) {
  return (
    <>
      <div className={styles.sectionSubTitle}>
        <PiMoneyWavy size={20} color="var(--color-secondary)" />
        <span>Skema Harga & Batas Stok</span>
      </div>

      <div className={styles.fourColumnRow}>
        <Input
          label="Harga Jual"
          placeholder="Rp xxx.xxx.xxx"
          value={formatRupiah(productForm.sellPrice)}
          variant={variant}
          onChange={(e) =>
            setProductForm({
              ...productForm,
              sellPrice: e.target.value.replace(/\D/g, ''),
            })
          }
        />
        <Input
          label="Harga Modal (COGS)"
          placeholder="Rp xxx.xxx.xxx"
          value={formatRupiah(productForm.cogs)}
          variant={variant}
          onChange={(e) =>
            setProductForm({
              ...productForm,
              cogs: e.target.value.replace(/\D/g, ''),
            })
          }
        />
        <Input
          type="number"
          label="Jumlah Stok"
          value={productForm.stock}
          variant={variant}
          onChange={(e) =>
            setProductForm({ ...productForm, stock: e.target.value })
          }
        />
        <Input
          type="number"
          label="Batas Alarm Minim Stok (Alert)"
          value={productForm.alertStock}
          variant={variant}
          onChange={(e) =>
            setProductForm({ ...productForm, alertStock: e.target.value })
          }
        />
      </div>

      <div className={styles.sectionSubTitle} style={{ marginTop: 12 }}>
        <PiMoneyWavy size={20} color="var(--color-secondary)    " />
        <span>Skema Harga Penyewaan</span>
      </div>

      <div className={styles.twoColumnRow}>
        <Input
          label="Harga Sewa"
          placeholder="Rp xxx.xxx.xxx"
          value={formatRupiah(productForm.rentPrice)}
          variant={variant}
          onChange={(e) =>
            setProductForm({
              ...productForm,
              rentPrice: e.target.value.replace(/\D/g, ''),
            })
          }
        />
        <Dropdown
          label="Durasi Sewa"
          value={productForm.rentDuration}
          options={rentDurationOptions}
          variant={variant}
          onChange={(val) =>
            setProductForm({ ...productForm, rentDuration: val })
          }
        />
      </div>

      {variant !== 'edit' && (
        <MarginSummaryCard
          totalRevenue="Rp 10.800.456"
          totalProfit="Rp 8.765.662"
          marginPercentage="47.7%"
          subtext="Bulan ini terjual 38 produk"
        />
      )}
    </>
  );
}
