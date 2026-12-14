import { useState } from 'react';
import { IoStar } from 'react-icons/io5';

import Tabs from '@/components/ui/Tabs/Tabs';
import RatingStars from '@/components/ui/RatingStars/RatingStars';
import Calendar from '@/components/ui/Calendar/Calendar';

import styles from './RuanganDetailTabs.module.css';

const TAB_ITEMS = [
  { id: 'description', label: 'Deskripsi' },
  { id: 'availability', label: 'Ketersediaan' },
  { id: 'reviews', label: 'Ulasan' },
];

const rupiah = (n) =>
  `Rp${new Intl.NumberFormat('id-ID').format(Number(n) || 0)}`;

export default function RuanganDetailTabs({
  description,
  facilities = [],
  availabilityData,
  reviewsStats,
}) {
  const [activeTab, setActiveTab] = useState('description');

  return (
    <>
      <Tabs items={TAB_ITEMS} activeTab={activeTab} onChange={setActiveTab} />

      <div className={styles.tabContentContainer}>
        {/* Deskripsi */}
        {activeTab === 'description' && description && (
          <div className={styles.descriptionContent}>
            <h4>{description.title}</h4>

            <p>{description.text}</p>

            {description.features && (
              <>
                <p className={styles.featureTitle}>Fitur Utama:</p>

                <ul>
                  {description.features.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </>
            )}

            {facilities.length > 0 && (
              <>
                <p className={styles.featureTitle}>Fasilitas & Add-on:</p>

                <ul>
                  {facilities.map((f) => (
                    <li key={f.nama}>
                      {f.nama} ({f.jumlah} unit) ·{' '}
                      {f.harga > 0 ? `${rupiah(f.harga)} / unit` : 'Gratis'}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}

        {/* Ketersediaan */}
        {activeTab === 'availability' && (
          <div className={styles.availabilityContent}>
            <Calendar mode="view" availabilityData={availabilityData} />
          </div>
        )}

        {/* Ulasan */}
        {activeTab === 'reviews' && reviewsStats && (
          <div>
            <div className={styles.ratingStatsContainer}>
              <div className={styles.ratingOverview}>
                <span className={styles.ratingLabelText}>
                  RATA-RATA PENILAIAN
                </span>

                <div className={styles.ratingRow}>
                  <div className={styles.ratingScore}>
                    {reviewsStats.average}
                  </div>
                  <span className={styles.totalReviewsText}>
                    {reviewsStats.totalReviews} ulasan
                  </span>
                </div>

                <RatingStars value={Number(reviewsStats.average)} size={28} readOnly />
              </div>

              <div className={styles.barsList}>
                {reviewsStats.bars.map((item) => (
                  <div key={item.stars} className={styles.barItem}>
                    <span className={styles.barLabel}>
                      {item.stars}
                      <IoStar size={12} className={styles.starIcon} />
                    </span>

                    <div className={styles.progressTrack}>
                      <div
                        className={styles.progressBar}
                        style={{
                          width: `${item.percentage}%`,
                        }}
                      />
                    </div>

                    <span className={styles.barCount}>{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.reviewList}>
              {reviewsStats.items.length === 0 && (
                <p className={styles.reviewText}>Belum ada ulasan.</p>
              )}
              {reviewsStats.items.map((rev) => (
                <div key={rev.id} className={styles.reviewCard}>
                  <div className={styles.reviewHeader}>
                    <div>
                      <span className={styles.reviewAuthor}>{rev.author}</span>

                      <span className={styles.reviewDate}>{rev.date}</span>
                    </div>

                    <RatingStars value={Number(rev.rating)} size={16} readOnly />
                  </div>

                  <p className={styles.reviewText}>{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}