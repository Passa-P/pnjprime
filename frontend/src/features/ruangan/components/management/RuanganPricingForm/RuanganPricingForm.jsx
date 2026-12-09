import { PiMoneyWavy } from 'react-icons/pi';

import Input from '@/components/ui/Input/Input';
import Dropdown from '@/components/ui/Dropdown/Dropdown';
import FacilitySelector from '@/features/ruangan/components/management/FacilitySelector/FacilitySelector';

import { durasiOptions } from '@/constants/durasiSewa';
import { formatRupiah } from '@/utils/formatters';
import usePajakOptions from '@/hooks/usePajakOptions';

import styles from './RuanganPricingForm.module.css';

export default function RuanganPricingForm({
  ruanganForm,
  setRuanganForm,
  facilities,
  setFacilities,
  onAddFacility,
  onRemoveFacility,
  variant = 'default',
  showPajak = false,
}) {
  const isView = variant === 'view';
  const pajakOptions = usePajakOptions(showPajak);

  const sanitizeNumber = (value) => value.replace(/\D/g, '');

  return (
    <>
      <div className={styles.sectionSubTitle}>
        <PiMoneyWavy size={20} color="var(--color-secondary)" />
        <span>Tarif Sewa & Fasilitas Ruangan</span>
      </div>

      <div className={styles.threeColumnRow}>
        {/* Tarif Publik: harga flat untuk satu paket durasi (per hari) */}
        <Input
          label="Tarif Sewa Publik (per paket durasi)"
          placeholder="Rp xxx.xxx.xxx"
          type="text"
          inputMode="numeric"
          value={formatRupiah(ruanganForm.publicRate)}
          variant={variant}
          disabled={isView}
          onChange={(e) =>
            setRuanganForm({
              ...ruanganForm,
              publicRate: sanitizeNumber(e.target.value),
            })
          }
        />

        {/* DIKOMEN: belum ada kolom tarif internal di database
        <Input
          label="Tarif Internal / Sivitas"
          placeholder="Rp xxx.xxx.xxx"
          type="text"
          inputMode="numeric"
          value={formatRupiah(ruanganForm.internalRate)}
          variant={variant}
          disabled={isView}
          onChange={(e) =>
            setRuanganForm({
              ...ruanganForm,
              internalRate: sanitizeNumber(e.target.value),
            })
          }
        />
        */}

        {/* Durasi Sewa: value = "1_jam" ... "full_day" */}
        <Dropdown
          label="Durasi Sewa"
          value={ruanganForm.duration}
          options={durasiOptions}
          placeholder="Pilih Durasi Sewa"
          variant={variant}
          disabled={isView}
          onChange={(val) => setRuanganForm({ ...ruanganForm, duration: val })}
        />
      </div>

      {showPajak && (
        <div className={styles.threeColumnRow}>
          <Dropdown
            label="Pajak"
            value={ruanganForm.idPajak || ''}
            options={pajakOptions}
            variant={variant}
            disabled={isView}
            onChange={(val) => setRuanganForm({ ...ruanganForm, idPajak: val })}
          />
        </div>
      )}

      <FacilitySelector
        facilities={facilities}
        onChange={setFacilities}
        onAddFacility={onAddFacility}
        onRemoveFacility={onRemoveFacility}
        variant={variant}
      />
    </>
  );
}