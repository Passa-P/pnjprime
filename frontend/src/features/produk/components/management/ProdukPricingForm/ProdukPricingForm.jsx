import { PiMoneyWavy } from 'react-icons/pi';
import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import MarginSummaryCard from '@/features/produk/components/management/MarginSummaryCard/MarginSummaryCard';
import usePajakOptions from '@/hooks/usePajakOptions';

import styles from './ProdukPricingForm.module.css';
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

export default function ProdukPricingForm({
  produkForm,
  setProdukForm,
  variant = 'default',
  showPajak = false,
}) {
  const isView = variant === 'view';
  const pajakOptions = usePajakOptions(showPajak);

  // Helper untuk membersihkan karakter non-angka
  const sanitizeNumber = (value) => value.replace(/\D/g, '');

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
          type="text"
          inputMode="numeric"
          value={formatRupiah(produkForm.sellPrice)}
          variant={variant}
          disabled={isView}
          onChange={(e) =>
            setProdukForm({
              ...produkForm,
              sellPrice: sanitizeNumber(e.target.value),
            })
          }
        />
        
        {/* <Input
          label="Harga Modal (COGS)"
          placeholder="Rp xxx.xxx.xxx"
          type="text"
          inputMode="numeric"
          value={formatRupiah(produkForm.cogs)}
          variant={variant}
          disabled={isView}
          onChange={(e) =>
            setProdukForm({
              ...produkForm,
              cogs: sanitizeNumber(e.target.value),
            })
          }
        /> */}
        
        <Input
          label="Jumlah Stok"
          placeholder="0"
          type="text" // 👈 Ubah ke text
          inputMode="numeric" // 👈 Agar keyboard HP muncul
          value={produkForm.stock || ''}
          variant={variant}
          disabled={isView}
          onChange={(e) =>
            setProdukForm({ 
              ...produkForm, 
              stock: sanitizeNumber(e.target.value) // 👈 Filter hanya angka
            })
          }
        />
        
        <Input
          label="Batas Alarm Minim Stok (Alert)"
          placeholder="0"
          type="text"
          inputMode="numeric"
          value={produkForm.alertStock || ''}
          variant={variant}
          disabled={isView}
          onChange={(e) =>
            setProdukForm({ 
              ...produkForm, 
              alertStock: sanitizeNumber(e.target.value)
            })
          }
        />
      </div>

      {showPajak && (
        <div className={styles.fourColumnRow}>
          <Dropdown
            label="Pajak"
            value={produkForm.idPajak || ''}
            options={pajakOptions}
            variant={variant}
            disabled={isView}
            onChange={(val) => setProdukForm({ ...produkForm, idPajak: val })}
          />
        </div>
      )}
    </>
  );
}