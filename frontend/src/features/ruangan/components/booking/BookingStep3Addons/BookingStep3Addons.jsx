import { useMemo } from 'react';
import { Info, ChevronLeft, ChevronRight } from 'lucide-react';

import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Checkbox from '@/components/ui/Checkbox/Checkbox';

import styles from './BookingStep3Addons.module.css';

const rupiah = (n) =>
  `Rp${new Intl.NumberFormat('id-ID').format(Number(n) || 0)}`;

export default function BookingStep3Addons({
  ruangan,
  formData = {},
  onChange,
  onPrev,
  onNext,
}) {
  const selectedAddons = formData.selectedAddons || [];

  // Add-on berasal dari data ruangan (ruangan.fasilitas), bukan dari /master/addons
  const addonsList = useMemo(
    () =>
      (ruangan?.addons || []).map((a) => ({
        id: a.nama, // nama unik per ruangan (divalidasi distinct di backend)
        name: a.nama,
        category: 'Add-on ruangan',
        price: a.harga,
        formattedPrice: `${rupiah(a.harga)} / unit`,
        stockAvailable: a.jumlah,
        stockTotal: a.jumlah,
      })),
    [ruangan]
  );

  const handleToggleAddon = (addon) => {
    const isSelected = selectedAddons.some((item) => item.id === addon.id);

    const updatedList = isSelected
      ? selectedAddons.filter((item) => item.id !== addon.id)
      : [
          ...selectedAddons,
          {
            id: addon.id,
            name: addon.name,
            quantity: 1,
            unitPrice: addon.price,
            totalPrice: addon.price,
          },
        ];

    onChange?.('selectedAddons', updatedList);
  };

  const handleQuantityChange = (addon, quantity) => {
    const updatedList = selectedAddons.map((item) => {
      if (item.id !== addon.id) return item;

      if (quantity === '') {
        return { ...item, quantity: '', totalPrice: 0 };
      }

      const qty = Math.min(
        addon.stockAvailable,
        Math.max(1, parseInt(quantity, 10) || 1)
      );

      return { ...item, quantity: qty, totalPrice: qty * addon.price };
    });

    onChange?.('selectedAddons', updatedList);
  };

  // Kolom jumlah yang dikosongkan dikembalikan ke 1 sebelum lanjut
  const handleNext = () => {
    const fixed = selectedAddons.map((item) =>
      item.quantity === ''
        ? { ...item, quantity: 1, totalPrice: item.unitPrice }
        : item
    );
    onChange?.('selectedAddons', fixed);
    onNext?.();
  };

  return (
    <div className={styles.stepContainer}>
      <Card variant="noBorder" className={styles.formCard}>
        <div className={styles.formHeader}>
          <h2>Pilih Add-ons</h2>
          <p>Lengkapi booking Anda dengan add-ons tambahan</p>
        </div>

        <div className={styles.sectionGroup}>
          <h3 className={styles.sectionTitle}>
            Add-ons Opsional ({selectedAddons.length})
          </h3>

          {addonsList.length === 0 ? (
            <div
              style={{
                padding: '2rem',
                textAlign: 'center',
                backgroundColor: '#f9fafb',
                borderRadius: '8px',
                border: '1px dashed #d1d5db',
                marginTop: '1rem',
              }}
            >
              <p style={{ margin: 0, color: '#6b7280', fontSize: '14px' }}>
                Ruangan ini tidak memiliki add-ons berbayar.
              </p>
            </div>
          ) : (
            <div className={styles.addonsGrid}>
              {addonsList.map((addon) => {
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
                        Maks. per booking:{' '}
                        <strong className={styles.stockValue}>
                          {addon.stockAvailable}
                        </strong>{' '}
                        unit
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
          )}
        </div>

        <div className={styles.infoBanner}>
          <Info size={18} className={styles.infoIcon} />
          <div className={styles.infoBannerContent}>
            <span className={styles.infoBannerHeader}>Catatan:</span>
            <ul className={styles.infoList}>
              <li>Add-ons opsional dapat dilewati jika tidak diperlukan</li>
              <li>Harga add-on dihitung sekali per booking</li>
              <li>Jumlah tidak boleh melebihi batas yang ditentukan ruangan</li>
            </ul>
          </div>
        </div>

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
            onClick={handleNext}
          >
            Lanjut ke Review <ChevronRight size={18} />
          </Button>
        </div>
      </Card>
    </div>
  );
}