import { useState } from 'react';
import { Tag, Send, ChevronLeft, CheckCircle2 } from 'lucide-react';

import styles from './ProdukBookingSummary.module.css';
import Card from '@/components/ui/Card/Card';
import Textarea from '@/components/ui/Textarea/Textarea';
import Button from '@/components/ui/Button/Button';
import RatingStars from '@/components/ui/RatingStars/RatingStars';

export default function ProdukBookingSummary({
  produk,
  bookingStatus = 'review',
  onSubmitRating,
  onFinishOrder,
  isPaid = false,
  isAdmin = false,
  onBack,
}) {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');

  const handleSubmitRating = () => {
    onSubmitRating?.({
      rating,
      review,
    });
  };

  if (!produk) return null;

  const produkPrice =
    typeof produk.price === 'number'
      ? produk.price
      : Number(produk.price.replace(/\D/g, ''));

  return (
    <Card className={styles.summaryCard} variant="noBorder">
      <h3>Rincian Bookingan</h3>
      <hr className={styles.divider} />

      <div className={styles.produkRow}>
        <div className={styles.imageBox}>
          <img src={produk.image} alt={produk.name} />
        </div>

        <div className={styles.produkMeta}>
          <h4>{produk.name}</h4>

          <div className={styles.metaBadgeList}>
            {produk.type && (
              <div className={styles.metaBadge}>
                <Tag size={14} className={styles.iconTag} />
                <span className={styles.typeText}>{produk.type}</span>
              </div>
            )}
          </div>
        </div>

        <div className={styles.produkPrice}>{produk.price}</div>
      </div>

      <hr className={styles.divider} />

      <div className={styles.estimationBanner}>
        <span className={styles.estimationLabel}>Estimasi Bookingan</span>
        <span className={styles.estimationPrice}>
          Rp {produkPrice.toLocaleString('id-ID')}
        </span>
      </div>

      {/* Paid */}
      {!isAdmin && bookingStatus === 'approved' && isPaid && (
        <div className={styles.customActions}>
          <hr className={styles.divider} />

          <Button
            variant="yellowDarkText"
            className={styles.nextBtn}
            onClick={onFinishOrder}
          >
            Selesaikan Pesanan <CheckCircle2 size={16} />
          </Button>

          <Button
            variant="outlineYellowDarkText"
            className={styles.nextBtn}
            onClick={onBack}
          >
            <ChevronLeft size={18} />
            Kembali
          </Button>
        </div>
      )}

      {/* Finished */}
      {bookingStatus === 'finished' && (
        <>
          <hr className={styles.divider} />
          
          <div className={styles.ratingRow}>
            <span>Nilai produk ini</span>
            <RatingStars
              value={rating}
              onChange={setRating}
              size={36}
              readOnly={false}
            />
          </div>

          <div>
            {rating > 0 && (
              <>
                <Textarea
                  className={styles.ratingTextarea}
                  placeholder="Berikan penilaian Anda terhadap produk ini..."
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  rows={4}
                />

                <Button
                  variant="yellowDarkText"
                  className={styles.nextBtn}
                  onClick={handleSubmitRating}
                >
                  <Send size={16} />
                  Kirim
                </Button>
              </>
            )}

            <Button
              variant="outlineYellowDarkText"
              className={styles.nextBtn}
              onClick={onBack}
            >
              <ChevronLeft size={18} />
              Kembali
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}
