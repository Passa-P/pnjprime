import { useState } from 'react';
import { Tag, Send, ChevronLeft, CheckCircle2 } from 'lucide-react';

import styles from './ProdukBookingSummary.module.css';
import ActionModal from '@/components/ui/ActionModal/ActionModal';
import Card from '@/components/ui/Card/Card';
import Textarea from '@/components/ui/Textarea/Textarea';
import Button from '@/components/ui/Button/Button';
import RatingStars from '@/components/ui/RatingStars/RatingStars';

export default function ProdukBookingSummary({
  produk,
  bookingStatus = 'review',
  onSubmitRating,
  sudahMengulas = false,
  ulasan = null,
  onFinishOrder,
  isPaid = false,
  isAdmin = false,
  onBack,
}) {
  const [actionModal, setActionModal] = useState(null);
  const [isFinishing, setIsFinishing] = useState(false);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');

  const handleSubmitRating = () => {
    onSubmitRating?.({
      rating,
      review,
    });
  };

  const handleOpenFinishModal = () => {
    setActionModal({
      type: 'confirmation',
      variant: 'success',
      icon: CheckCircle2,
      title: 'Selesaikan Pesanan?',
      message: 'Apakah kamu yakin ingin menyelesaikan pesanan produk ini?',
      confirmText: 'Selesaikan',
    });
  };

  const handleConfirmFinish = async () => {
    if (isFinishing) return;

    setIsFinishing(true);

    try {
      const success = await onFinishOrder?.();

      if (success) {
        setActionModal(null);
      }
    } finally {
      setIsFinishing(false);
    }
  };

  if (!produk) return null;

  const produkPrice =
    typeof produk.price === 'number'
      ? produk.price
      : Number(produk.price.replace(/\D/g, ''));

  return (
    <>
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
              onClick={handleOpenFinishModal}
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
        {!isAdmin && bookingStatus === 'finished' && (
          <>
            <hr className={styles.divider} />

            {sudahMengulas ? (
              <div>
                <p>Terima kasih, ulasan Anda sudah terkirim.</p>
                {ulasan && <RatingStars value={Number(ulasan.rating)} size={28} readOnly />}
                {ulasan?.komentar && <p>“{ulasan.komentar}”</p>}
              </div>
            ) : (
              <div className={styles.ratingRow}>
                <span>Nilai produk ini</span>
                <RatingStars
                  value={rating}
                  onChange={setRating}
                  size={36}
                  readOnly={false}
                />
              </div>
            )}

            <div>
              {!sudahMengulas && rating > 0 && (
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

      <ActionModal
        open={!!actionModal}
        type={actionModal?.type}
        variant={actionModal?.variant}
        icon={actionModal?.icon}
        title={actionModal?.title}
        message={actionModal?.message}
        confirmText={actionModal?.confirmText}
        cancelText="Batal"
        onConfirm={handleConfirmFinish}
        onClose={() => {
          if (!isFinishing) setActionModal(null);
        }}
        isLoading={isFinishing}
      />
    </>
  );
}
