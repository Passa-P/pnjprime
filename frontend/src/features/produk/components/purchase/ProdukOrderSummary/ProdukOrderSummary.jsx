import { useState } from 'react';
import { Tag, ChevronLeft, Clock, CheckCircle2, Send } from 'lucide-react';

import ActionModal from '@/components/ui/ActionModal/ActionModal';
import Button from '@/components/ui/Button/Button';
import Input from '@/components/ui/Input/Input';
import Textarea from '@/components/ui/Textarea/Textarea';
import styles from './ProdukOrderSummary.module.css';
import Card from '@/components/ui/Card/Card';
import Badge from '@/components/ui/Badge/Badge';
import RatingStars from '@/components/ui/RatingStars/RatingStars';

export default function ProdukOrderSummary({
  produk,
  promoCode,
  onPromoChange,
  onApplyPromo,
  subtotal,
  shippingFee,
  discount,
  tax,
  showTax,
  taxPercent = 0,
  total,
  showPromo,
  onNext,
  onFinishOrder,
  canFinish = false,
  isSubmitting,
  isCustom = false,
  isAdmin = false,
  bookingStatus = 'pending',
  onApproveOrder,
  currentStep = 1,
  preOrderDuration,
  preOrderUnit,
  onBack,
  onSubmitRating,
  sudahMengulas = false,
  ulasan = null,
}) {
  const [actionModal, setActionModal] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isFinishing, setIsFinishing] = useState(false);

  const handleOpenNextModal = () => {
    setActionModal({
      type: 'confirmation',
      variant: 'success',
      icon: Send,
      title: 'Lanjut ke Pembayaran?',
      message:
        'Apakah kamu yakin ingin melanjutkan proses pembayaran pesanan ini?',
      confirmText: 'Lanjut Pembayaran',
      actionType: 'next',
    });
  };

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
      message: 'Apakah kamu yakin ingin menyelesaikan pesanan ini?',
      confirmText: 'Selesaikan',
      actionType: 'finish',
    });
  };

  const handleConfirmAction = async () => {
    if (isConfirming || isFinishing || isSubmitting) return;

    const isNext = actionModal?.actionType === 'next';

    if (isNext) {
      setIsConfirming(true);
    } else {
      setIsFinishing(true);
    }

    try {
      const success = isNext ? await onNext?.() : await onFinishOrder?.();

      if (success) {
        setActionModal(null);
      }
    } finally {
      setIsConfirming(false);
      setIsFinishing(false);
    }
  };

  return (
    <>
      <Card className={styles.summaryCard} variant="noBorder">
        <h3>Rincian Pesanan</h3>
        <hr className={styles.divider} />

        {/* Informasi Produk */}
        <div className={styles.produkRow}>
          <div className={styles.imageBox}>
            <img src={produk.image} alt={produk.name} />
          </div>

          <div className={styles.produkMeta}>
            <h4>{produk.name}</h4>

            {isCustom ? (
              <>
                <div className={styles.metaBadge}>
                  <Tag size={14} className={styles.iconTag} />
                  <span className={styles.typeText}>{produk.type}</span>
                </div>

                <div className={styles.preOrderInfo}>
                  <Clock size={14} />
                  <span>
                    Pre-Order
                    {preOrderDuration
                      ? ` ${preOrderDuration} ${preOrderUnit || 'hari'}`
                      : ''}
                  </span>
                </div>
              </>
            ) : (
              <span className={styles.quantityText}>x{produk.quantity}</span>
            )}
          </div>

          {!isCustom && (
            <div className={styles.produkPrice}>{produk.price}</div>
          )}
        </div>

        {isCustom ? (
          <>
            <hr className={styles.divider} />

            {/* Admin + Custom + Pending */}
            {isAdmin && bookingStatus === 'pending' && (
              <div className={styles.customActions}>
                <Button
                  variant="yellowDarkText"
                  className={styles.nextBtn}
                  onClick={onApproveOrder}
                >
                  Setujui Pesanan <CheckCircle2 size={16} />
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

            {/* Admin + Custom + Approved */}
            {isAdmin && bookingStatus === 'approved' && (
              <Badge
                variant="successBorderless"
                size="large"
                icon={CheckCircle2}
                className={styles.fullWidthBadge}
              >
                Pesanan Disetujui
              </Badge>
            )}

            {/* Customer + Custom + Pending */}
            {!isAdmin && bookingStatus === 'pending' && (
              <div className={styles.customActions}>
                {onNext ? (
                  <Button
                    variant="yellowDarkText"
                    className={styles.nextBtn}
                    onClick={onNext}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Memproses...' : 'Pesan Sekarang'}
                    <Send size={16} />
                  </Button>
                ) : (
                  <>
                    <Badge
                      variant="secondary"
                      size="large"
                      className={styles.fullWidthBadge}
                    >
                      Menunggu...
                    </Badge>

                    <Button
                      variant="outlineYellowDarkText"
                      className={styles.nextBtn}
                      onClick={onBack}
                    >
                      <ChevronLeft size={18} />
                      Kembali
                    </Button>
                  </>
                )}
              </div>
            )}

            {/* Customer + Custom + Approved */}
            {!isAdmin && bookingStatus === 'approved' && (
              <div className={styles.customActions}>
                {canFinish && (
                  <Button
                    variant="yellowDarkText"
                    className={styles.nextBtn}
                    onClick={handleOpenFinishModal}
                  >
                    Selesaikan Pesanan <CheckCircle2 size={16} />
                  </Button>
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
            )}

            {/* Customer + Custom + Finished */}
            {!isAdmin && bookingStatus === 'finished' && (
              <>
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

            {/* Status Cancelled */}
            {bookingStatus === 'cancelled' && (
              <Badge
                variant="secondary"
                size="large"
                className={styles.fullWidthBadge}
              >
                Pesanan Dibatalkan
              </Badge>
            )}
          </>
        ) : (
          <>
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

            <div className={styles.priceLines}>
              <div className={styles.priceRow}>
                <span>Subtotal Produk</span>
                <span>{subtotal}</span>
              </div>

              <div className={styles.priceRow}>
                <span>Ongkos Kirim</span>
                <span className={styles.shippingNote}>
                  Dikabarkan admin via email/chat
                </span>
              </div>

              <div className={styles.priceRow}>
                <span>Diskon Voucher</span>
                <span className={styles.discountText}>{discount}</span>
              </div>

              {showTax && (
                <div className={styles.priceRow}>
                  <span>
                    Total Pajak{taxPercent > 0 ? ` (${taxPercent}%)` : ''}
                  </span>
                  <span>{tax}</span>
                </div>
              )}

              <div className={`${styles.priceRow} ${styles.totalRow}`}>
                <span>Total Pembayaran</span>
                <span className={styles.totalPrice}>{total}</span>
              </div>
            </div>

            {onNext && (
              <Button
                variant="yellowDarkText"
                className={styles.nextBtn}
                onClick={handleOpenNextModal}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Memproses...' : 'Lanjut Pembayaran'}
              </Button>
            )}

            {/* Customer + Non-Custom + Approved */}
            {!isAdmin && bookingStatus === 'approved' && (
              <div className={styles.customActions}>
                <hr className={styles.divider} />

                {canFinish && (
                  <Button
                    variant="yellowDarkText"
                    className={styles.nextBtn}
                    onClick={handleOpenFinishModal}
                  >
                    Selesaikan Pesanan <CheckCircle2 size={16} />
                  </Button>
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
            )}

            {/* Customer + Non-Custom + Finished */}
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
        onConfirm={handleConfirmAction}
        onClose={() => {
          if (!isConfirming && !isFinishing && !isSubmitting) {
            setActionModal(null);
          }
        }}
        isLoading={isConfirming || isFinishing || isSubmitting}
      />
    </>
  );
}
