import { Plus, X } from 'lucide-react';
import QuantitySelector from '@/components/ui/QuantitySelector/QuantitySelector';
import { formatRupiah } from '@/utils/formatters';
import styles from './FacilitySelector.module.css';

export default function FacilitySelector({
  facilities = [],
  onChange,
  onAddFacility,
  onRemoveFacility,
  variant = 'default',
}) {
  const handleToggle = (id) => {
    const updated = facilities.map((f) =>
      f.id === id ? { ...f, checked: !f.checked } : f
    );
    onChange?.(updated);
  };

  const handleNameChange = (id, name) => {
    const updated = facilities.map((f) => (f.id === id ? { ...f, name } : f));
    onChange?.(updated);
  };

  const handlePriceChange = (id, rawValue) => {
    const numericValue = rawValue.replace(/\D/g, '');
    const formattedPrice = formatRupiah(numericValue);

    const updated = facilities.map((f) =>
      f.id === id ? { ...f, price: formattedPrice } : f
    );
    onChange?.(updated);
  };

  const handleQtyChange = (id, qty) => {
    const updated = facilities.map((f) => (f.id === id ? { ...f, qty } : f));
    onChange?.(updated);
  };

  const isView = variant === 'view';

  return (
    <div className={styles.wrapper}>
      <label className={styles.mainLabel}>Fasilitas & Perlengkapan</label>
      <div
        className={`${styles.grid} ${
          variant === 'edit' ? styles.twoColumnGrid : ''
        }`}
      >
        {facilities.map((item) => (
          <div
            key={item.id}
            className={`${styles.card} ${item.checked ? styles.activeCard : ''} ${
              variant === 'edit' ? styles.editVariant : ''
            }`}
          >
            <div className={styles.cardHeader}>
              <div className={styles.leftHeader}>
                <input
                  type="checkbox"
                  id={`facility-chk-${item.id}`}
                  checked={item.checked}
                  onChange={() => handleToggle(item.id)}
                  disabled={isView}
                  className={styles.checkbox}
                />

                <input
                  type="text"
                  value={item.name}
                  placeholder="Nama Fasilitas"
                  onChange={(e) => handleNameChange(item.id, e.target.value)}
                  disabled={isView}
                  className={styles.nameInput}
                />
              </div>

              <div className={styles.rightHeader}>
                {isView ? (
                  <span className={styles.viewQuantity}>{item.qty || 1}x</span>
                ) : (
                  <>
                    <QuantitySelector
                      value={item.qty || 1}
                      onChange={(val) => handleQtyChange(item.id, val)}
                    />

                    <button
                      type="button"
                      title="Hapus Fasilitas"
                      className={styles.removeBtn}
                      onClick={() => onRemoveFacility?.(item.id)}
                    >
                      <X size={14} />
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className={styles.priceInputWrapper}>
              <input
                type="text"
                placeholder="Rp 0"
                value={item.price || ''}
                disabled={isView}
                onChange={(e) => handlePriceChange(item.id, e.target.value)}
                className={styles.priceInput}
              />
            </div>
          </div>
        ))}

        {variant !== 'view' && (
          <button
            type="button"
            className={styles.addCardBtn}
            onClick={onAddFacility}
          >
            <Plus size={24} color="var(--color-hint)" />
          </button>
        )}
      </div>
    </div>
  );
}
