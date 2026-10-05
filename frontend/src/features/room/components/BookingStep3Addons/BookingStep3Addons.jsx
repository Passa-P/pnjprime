import { Info, ChevronLeft, ChevronRight } from 'lucide-react';

import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Checkbox from '@/components/ui/Checkbox/Checkbox';

import styles from './BookingStep3Addons.module.css';

const MOCK_ADDONS = [
  {
    id: 'proyektor',
    name: 'Proyektor & Layar',
    category: 'Proyektor & Layar',
    stockAvailable: 16,
    stockTotal: 16,
    price: 100000,
    formattedPrice: 'Rp 100.000',
  },
  {
    id: 'audio',
    name: 'Sistem Audio (Mic & Speaker)',
    category: 'Sistem Audio (Mic & Speaker)',
    stockAvailable: 26,
    stockTotal: 26,
    price: 150000,
    formattedPrice: 'Rp 150.000',
  },
  {
    id: 'whiteboard',
    name: 'Whiteboard dan Flipchart',
    category: 'Whiteboard dan Flipchart',
    stockAvailable: 4,
    stockTotal: 4,
    price: 50000,
    formattedPrice: 'Rp 50.000',
  },
  {
    id: 'catering',
    name: 'Makan Siang & Malam',
    category: 'Makan Siang & Malam',
    stockAvailable: 268,
    stockTotal: 268,
    price: 35000,
    formattedPrice: 'Rp 35.000',
  },
  {
    id: 'snack',
    name: 'Snack & Coffee Break',
    category: 'Snack & Coffee Break',
    stockAvailable: 386,
    stockTotal: 386,
    price: 25000,
    formattedPrice: 'Rp 25.000',
  },
  {
    id: 'technician',
    name: 'Tim Teknis',
    category: 'Teknisi, Kebersihan, Keamanan',
    stockAvailable: 36,
    stockTotal: 36,
    price: 200000,
    formattedPrice: 'Rp 200.000',
  },
];

export default function BookingStep3Addons({
  formData = {},
  onChange,
  onPrev,
  onNext,
}) {
  const selectedAddons = formData.selectedAddons || [];

  const handleToggleAddon = (addon) => {
    const isSelected = selectedAddons.some((item) => item.id === addon.id);

    let updatedList = [];
    if (isSelected) {
      updatedList = selectedAddons.filter((item) => item.id !== addon.id);
    } else {
      updatedList = [
        ...selectedAddons,
        {
          id: addon.id,
          name: addon.name,
          quantity: 1,
          unitPrice: addon.price,
          totalPrice: addon.price,
        },
      ];
    }

    if (onChange) onChange('selectedAddons', updatedList);
  };

  const handleQuantityChange = (addon, quantity) => {
    const updatedList = selectedAddons.map((item) => {
      if (item.id === addon.id) {
        if (quantity === '') {
          return {
            ...item,
            quantity: '',
            totalPrice: 0,
          };
        }

        const qty = Math.min(
          addon.stockAvailable,
          Math.max(1, parseInt(quantity, 10))
        );

        return {
          ...item,
          quantity: qty,
          totalPrice: qty * addon.price,
        };
      }

      return item;
    });

    onChange?.('selectedAddons', updatedList);
  };

  return (
    <div className={styles.stepContainer}>
      <Card variant="default" className={styles.formCard}>
        <div className={styles.formHeader}>
          <h2>Pilih Add-ons</h2>
          <p>Lengkapi booking Anda dengan add-ons tambahan</p>
        </div>

        <div className={styles.sectionGroup}>
          <h3 className={styles.sectionTitle}>
            Add-ons Opsional ({MOCK_ADDONS.length})
          </h3>

          {/* Grid Addons */}
          <div className={styles.addonsGrid}>
            {MOCK_ADDONS.map((addon) => {
              const selectedItem = selectedAddons.find(
                (item) => item.id === addon.id
              );
              const isSelected = !!selectedItem;

              return (
                <Checkbox
                  key={addon.id}
                  id={`addon-${addon.id}`}
                  variant="card"
                  label={addon.name}
                  checked={isSelected}
                  onChange={() => handleToggleAddon(addon)}
                >
                  <div className={styles.cardDetails}>
                    <p>{addon.category}</p>

                    <p>
                      Stok Tersedia:{' '}
                      <strong className={styles.stockValue}>
                        {addon.stockAvailable}
                      </strong>{' '}
                      / {addon.stockTotal}
                    </p>

                    {isSelected && (
                      <div className={styles.selectedRow}>
                        <div className={styles.qtyControl}>
                          <label htmlFor={`qty-${addon.id}`}>Jumlah:</label>
                          <input
                            id={`qty-${addon.id}`}
                            type="number"
                            min="1"
                            max={addon.stockAvailable}
                            value={selectedItem?.quantity ?? 1}
                            className={styles.qtyInput}
                            onChange={(e) =>
                              handleQuantityChange(addon, e.target.value)
                            }
                          />
                        </div>

                        <span className={styles.addonPrice}>
                          {addon.formattedPrice}
                        </span>
                      </div>
                    )}
                  </div>
                </Checkbox>
              );
            })}
          </div>
        </div>

        {/* Info Banner */}
        <div className={styles.infoBanner}>
          <Info size={18} className={styles.infoIcon} />
          <div className={styles.infoBannerContent}>
            <span className={styles.infoBannerHeader}>Catatan:</span>
            <ul className={styles.infoList}>
              <li>Add-ons opsional dapat dilewati jika tidak diperlukan</li>
              <li>Pastikan jumlah tidak melebihi stock yang tersedia</li>
            </ul>
          </div>
        </div>

        {/* Bottom Nav Buttons */}
        <div className={styles.navigationRow}>
          <Button
            variant="outlineYellowDarkText"
            className={styles.prevBtn}
            onClick={onPrev}
          >
            <ChevronLeft size={18} /> Kembali
          </Button>

          <Button
            variant="yellowDarkText"
            className={styles.nextBtn}
            onClick={onNext}
          >
            Lanjut ke Review <ChevronRight size={18} />
          </Button>
        </div>
      </Card>
    </div>
  );
}
