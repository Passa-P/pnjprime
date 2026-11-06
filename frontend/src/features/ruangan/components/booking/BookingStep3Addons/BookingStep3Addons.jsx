import { useState, useEffect } from 'react';
import { Info, ChevronLeft, ChevronRight } from 'lucide-react';

import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import Checkbox from '@/components/ui/Checkbox/Checkbox';
import apiClient from '@/lib/apiClient';

import styles from './BookingStep3Addons.module.css';

export default function BookingStep3Addons({
  formData = {},
  onChange,
  onPrev,
  onNext,
}) {
  const selectedAddons = formData.selectedAddons || [];
  
  // State untuk data dari API
  const [addonsList, setAddonsList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Tarik data saat komponen dimuat
  useEffect(() => {
    apiClient.get('/master/addons')
      .then((res) => {
        setAddonsList(res.data.data || []);
      })
      .catch((err) => {
        console.error("Gagal memuat add-ons:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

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

    if (onChange) onChange('selectedAddons', updatedList);
  };

  const handleQuantityChange = (addon, quantity) => {
    const updatedList = selectedAddons.map((item) => {
      if (item.id === addon.id) {
        if (quantity === '') {
          return { ...item, quantity: '', totalPrice: 0 };
        }

        const qty = Math.min(
          addon.stockAvailable,
          Math.max(1, parseInt(quantity, 10))
        );

        return { ...item, quantity: qty, totalPrice: qty * addon.price };
      }
      return item;
    });

    onChange?.('selectedAddons', updatedList);
  };

  // Tampilan Loading
  if (loading) {
    return (
      <div className={styles.stepContainer}>
        <Card variant="noBorder" className={styles.formCard}>
          <p style={{ padding: '2rem', textAlign: 'center' }}>Memuat data add-ons...</p>
        </Card>
      </div>
    );
  }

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

          {/* 👇 KONDISI JIKA TIDAK ADA ADD-ONS 👇 */}
          {addonsList.length === 0 ? (
            <div style={{ 
              padding: '2rem', 
              textAlign: 'center', 
              backgroundColor: '#f9fafb', 
              borderRadius: '8px',
              border: '1px dashed #d1d5db',
              marginTop: '1rem'
            }}>
              <p style={{ margin: 0, color: '#6b7280', fontSize: '14px' }}>
                Tidak ada layanan add-ons yang tersedia.
              </p>
            </div>
          ) : (
            // 👇 KONDISI JIKA ADA ADD-ONS 👇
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
          )}
        </div>

        {/* Info Banner */}
        <div className={styles.infoBanner}>
          <Info size={18} className={styles.infoIcon} />
          <div className={styles.infoBannerContent}>
            <span className={styles.infoBannerHeader}>Catatan:</span>
            <ul className={styles.infoList}>
              <li>Add-ons opsional dapat dilewati jika tidak diperlukan</li>
              <li>Pastikan jumlah tidak melebihi stok yang tersedia</li>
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