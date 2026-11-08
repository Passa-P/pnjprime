import Button from '@/components/ui/Button/Button';
import Input from '@/components/ui/Input/Input';
import styles from './ProdukOrderSummary.module.css';
import Card from '@/components/ui/Card/Card';

export default function ProdukOrderSummary({
  produk,
  promoCode,
  onPromoChange,
  onApplyPromo,
  subtotal,
  shippingFee,
  discount,
  tax,      // 👈 Tambahan prop pajak
  showTax,  // 👈 Tambahan prop boolean tampil pajak
  total,
  showPromo,
  onNext,
  isSubmitting, 
}) {
  return (
    <Card className={styles.summaryCard} variant="noBorder">
      <h3>Rincian Pesanan</h3>
      <hr className={styles.divider} />

      {/* Item Info */}
      <div className={styles.produkRow}>
        <div className={styles.imageBox}>
          <img src={produk.image} alt={produk.name} />
        </div>
        <div className={styles.produkMeta}>
          <h4>{produk.name}</h4>
          <span className={styles.quantityText}>x{produk.quantity}</span>
        </div>
        <div className={styles.produkPrice}>{produk.price}</div>
      </div>

      {/* Promo Voucher Group */}
      {showPromo && (
        <div className={styles.promoGroup}>
          <Input
            placeholder="Masukan Kode Promo"
            value={promoCode}
            onChange={(e) => onPromoChange(e.target.value)}
            className={styles.promoInput}
          />
          <Button
            variant="yellowDarkText"
            onClick={onApplyPromo}
            className={styles.promoBtn}
          >
            Gunakan
          </Button>
        </div>
      )}

      <hr className={styles.divider} />

      {/* Pricing Lines */}
      <div className={styles.priceLines}>
        <div className={styles.priceRow}>
          <span>Subtotal Produk</span>
          <span>{subtotal}</span>
        </div>
        <div className={styles.priceRow}>
          <span>Total Ongkos Kirim</span>
          <span>{shippingFee}</span>
        </div>
        <div className={styles.priceRow}>
          <span>Diskon Voucher</span>
          <span className={styles.discountText}>{discount}</span>
        </div>

        {/* 👇 BARIS PAJAK BARU 👇 */}
        {showTax && (
          <div className={styles.priceRow}>
            <span>Total Pajak (PPN 11%)</span>
            <span>{tax}</span>
          </div>
        )}

        <div className={`${styles.priceRow} ${styles.totalRow}`}>
          <span>Total Pembayaran</span>
          <span className={styles.totalPrice}>{total}</span>
        </div>
      </div>

      {/* Next Step Button */}
      {onNext && (
        <Button
          variant="yellowDarkText"
          className={styles.nextBtn}
          onClick={onNext}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Memproses...' : 'Lanjut Pembayaran'}
        </Button>
      )}
    </Card>
  );
}