import { useState } from 'react';
import { IoStar } from 'react-icons/io5';

import Tabs from '@/components/ui/Tabs/Tabs';
import RatingStars from '@/components/ui/RatingStars/RatingStars';
import Calendar from '@/components/ui/Calendar/Calendar';

import styles from './ProdukDetailTabs.module.css';

export default function ProdukDetailTabs({
  layananType,
  description,
  specification,
  availabilityData,
  reviewsStats,
}) {
  const [activeTab, setActiveTab] = useState('description');

  const TAB_ITEMS = [
    { id: 'description', label: 'Deskripsi' },
    {
      id: layananType === 'produkBooking' ? 'availability' : 'specification',
      label: layananType === 'produkBooking' ? 'Ketersediaan' : 'Spesifikasi',
    },
    { id: 'reviews', label: 'Ulasan' },
  ];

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
                <p className={styles.featureTitlef}>Fitur Utama:</p>

                <ul>
                  {description.features.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}

        {/* Spesifikasi */}
        {activeTab === 'specification' && layananType === 'produkOrder' && (
          <div>
            {specification.map((group, groupIndex) => (
              <div key={groupIndex} className={styles.specGroup}>
                <p className={styles.specTitle}>{group.title}</p>

                {group.items.map((spec, index) => (
                  <div key={index} className={styles.specRow}>
                    <span className={styles.specLabel}>{spec.label}:</span>

                    <span className={styles.specValue}>{spec.value}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Ketersediaan */}
        {activeTab === 'availability' && layananType === 'produkBooking' && (
          <div className={styles.availabilityContent}>
            <Calendar mode="view" availabilityData={availabilityData} subtitle="Ketersediaan produk pada bulan ini" />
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
