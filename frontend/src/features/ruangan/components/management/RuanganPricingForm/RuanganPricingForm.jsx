import { PiMoneyWavy } from 'react-icons/pi';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import FacilitySelector from '@/features/ruangan/components/management/FacilitySelector/FacilitySelector';
import MarginSummaryCard from '@/features/produk/components/management/MarginSummaryCard/MarginSummaryCard';

import styles from './RuanganPricingForm.module.css';
import { formatRupiah } from '@/utils/formatters';

const durationOptions = [
  { value: '', label: 'Pilih Durasi Sewa' },
  { value: '1_hour', label: '1 Jam' },
  { value: '2_hours', label: '2 Jam' },
  { value: '3_hours', label: '3 Jam' },
  { value: '4_hours', label: '4 Jam' },
  { value: '5_hours', label: '5 Jam' },
  { value: '6_hours', label: '6 Jam' },
  { value: 'fullDay', label: 'Full Day (08:00 - 17:00)' },
];

export default function RuanganPricingForm({
  ruanganForm,
  setRuanganForm,
  facilities,
  setFacilities,
  onAddFacility,
  onRemoveFacility,
  variant = 'default',
}) {
  const isView = variant === 'view';

  return (
    <>
      <div className={styles.sectionSubTitle}>
        <PiMoneyWavy size={20} color="var(--color-secondary)" />
        <span>Tarif Sewa & Fasilitas Ruangan</span>
      </div>

      <div className={styles.threeColumnRow}>
        <Input
          label="Tarif Sewa Publik (Per jam)"
          placeholder="Rp xxx.xxx.xxx"
          value={formatRupiah(ruanganForm.publicRate)}
          variant={variant}
          disabled={isView}
          onChange={(e) =>
            setRuanganForm({
              ...ruanganForm,
              publicRate: e.target.value.replace(/\D/g, ''),
            })
          }
        />
        <Input
          label="Tarif Internal / Sivitas"
          placeholder="Rp xxx.xxx.xxx"
          value={formatRupiah(ruanganForm.internalRate)}
          variant={variant}
          disabled={isView}
          onChange={(e) =>
            setRuanganForm({
              ...ruanganForm,
              internalRate: e.target.value.replace(/\D/g, ''),
            })
          }
        />
        <Dropdown
          label="Durasi Sewa"
          value={ruanganForm.duration}
          options={durationOptions}
          variant={variant}
          disabled={isView}
          onChange={(val) => setRuanganForm({ ...ruanganForm, duration: val })}
        />
      </div>

      <FacilitySelector
        facilities={facilities}
        onChange={setFacilities}
        onAddFacility={onAddFacility}
        onRemoveFacility={onRemoveFacility}
        variant={variant}
      />

      {/* {variant !== 'edit' && (
        <MarginSummaryCard
          totalRevenue="Rp 10.800.456"
          totalProfit="Rp 8.765.662"
          marginPercentage="47.7%"
          subtext="Bulan ini telah di booking 38 kali"
        />
      )} */}
    </>
  );
}
