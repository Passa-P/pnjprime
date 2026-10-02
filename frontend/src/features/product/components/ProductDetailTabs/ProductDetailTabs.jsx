import { useState } from 'react';
import { IoStar } from 'react-icons/io5';
import Tabs from '@/components/ui/Tabs/Tabs';
import styles from './ProductDetailTabs.module.css';

const TAB_ITEMS = [
  { id: 'description', label: 'Deskripsi' },
  { id: 'specification', label: 'Spesifikasi' },
  { id: 'reviews', label: 'Ulasan' },
];

export default function ProductDetailTabs({
  description,
  specification,
  reviewsStats,
}) {
  const [activeTab, setActiveTab] = useState('description');

  return (
    <>
      <Tabs items={TAB_ITEMS} activeTab={activeTab} onChange={setActiveTab} />

      <div className={styles.tabContentContainer}>
        {/* Tab 1: Deskripsi */}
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
          </div>
        )}

        {/* Tab 2: Spesifikasi */}
        {activeTab === 'specification' && specification && (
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

        {/* Tab 3: Ulasan */}
        {activeTab === 'reviews' && reviewsStats && (
          <div>
            <div className={styles.ratingStatsContainer}>
              <div className={styles.ratingOverview}>
                <span className={styles.ratingLabelText}>
                  Rata-Rata Penilaian
                </span>
                <div className={styles.ratingRow}>
                  {' '}
                  <div className={styles.ratingScore}>
                    {reviewsStats.average}
                  </div>
                  <span className={styles.totalReviewsText}>
                    {reviewsStats.totalReviews} ulasan
                  </span>
                </div>

                <div className={styles.placeholderInline}>[RatingStars]</div>
              </div>

              <div className={styles.barsList}>
                {reviewsStats.bars.map((item) => (
                  <div key={item.stars} className={styles.barItem}>
                    <span className={styles.barLabel}>
                      {item.stars}{' '}
                      <IoStar size={12} className={styles.starIcon} />
                    </span>

                    <div className={styles.progressTrack}>
                      <div
                        className={styles.progressBar}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>

                    <span className={styles.barCount}>{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.reviewList}>
              {reviewsStats.items.map((rev) => (
                <div key={rev.id} className={styles.reviewCard}>
                  <div className={styles.reviewHeader}>
                    <div>
                      <span className={styles.reviewAuthor}>{rev.author}</span>
                      <span className={styles.reviewDate}>{rev.date}</span>
                    </div>

                    <div className={styles.placeholderInline}>
                      [RatingStars]
                    </div>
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
