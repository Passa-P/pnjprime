import { useEffect } from 'react';

import useInView from '@/hooks/useInView';
import useResponsiveColumns from '@/hooks/useResponsiveColumns';
import Pagination from '@/components/ui/Pagination/Pagination';
import usePagination from '@/hooks/usePagination';
import InfoCard from '@/features/info/components/InfoCard/InfoCard';
import InfoHeroBanner from '@/features/info/components/InfoHeroBanner/InfoHeroBanner';
import InfoFilterBar from '@/features/info/components/InfoFilterBar/InfoFilterBar';
import styles from './Information.module.css';

const mockInfo = [
  {
    id: 1,
    type: 'Pemberitahuan',
    title: 'Produk Baru Kini Tersedia di PNJ PRIME',
    date: '09 Sep 2026',
    time: '19:17 WIB',
    description:
      'PNJ PRIME kembali menghadirkan berbagai produk baru hasil pengembangan dan inovasi dari sivitas akademika Politeknik Negeri Jakarta. Kehadiran ...',
    image: '/src/assets/images/information-image.png',
  },
  {
    id: 2,
    type: 'Pemberitahuan',
    title: 'Produk Baru Kini Tersedia di PNJ PRIME',
    date: '09 Sep 2026',
    time: '19:17 WIB',
    description:
      'PNJ PRIME kembali menghadirkan berbagai produk baru hasil pengembangan dan inovasi dari sivitas akademika Politeknik Negeri Jakarta. Kehadiran ...',
    image: '/src/assets/images/information-image.png',
  },
  {
    id: 3,
    type: 'Pemberitahuan',
    title: 'Produk Baru Kini Tersedia di PNJ PRIME',
    date: '09 Sep 2026',
    time: '19:17 WIB',
    description:
      'PNJ PRIME kembali menghadirkan berbagai produk baru hasil pengembangan dan inovasi dari sivitas akademika Politeknik Negeri Jakarta. Kehadiran ...',
    image: '/src/assets/images/information-image.png',
  },
  {
    id: 4,
    type: 'Pemberitahuan',
    title: 'Produk Baru Kini Tersedia di PNJ PRIME',
    date: '09 Sep 2026',
    time: '19:17 WIB',
    description:
      'PNJ PRIME kembali menghadirkan berbagai produk baru hasil pengembangan dan inovasi dari sivitas akademika Politeknik Negeri Jakarta. Kehadiran ...',
    image: '/src/assets/images/information-image.png',
  },
  {
    id: 5,
    type: 'Pemberitahuan',
    title: 'Produk Baru Kini Tersedia di PNJ PRIME',
    date: '09 Sep 2026',
    time: '19:17 WIB',
    description:
      'PNJ PRIME kembali menghadirkan berbagai produk baru hasil pengembangan dan inovasi dari sivitas akademika Politeknik Negeri Jakarta. Kehadiran ...',
    image: '/src/assets/images/information-image.png',
  },
  {
    id: 6,
    type: 'Pemberitahuan',
    title: 'Produk Baru Kini Tersedia di PNJ PRIME',
    date: '09 Sep 2026',
    time: '19:17 WIB',
    description:
      'PNJ PRIME kembali menghadirkan berbagai produk baru hasil pengembangan dan inovasi dari sivitas akademika Politeknik Negeri Jakarta. Kehadiran ...',
    image: '/src/assets/images/information-image.png',
  },
];

export default function Information() {
  const { currentPage, totalPages, totalItems, paginatedData, onPageChange } =
    usePagination(mockInfo, 9);

  const { ref: sectionRef, isInView } = useInView();

  const columns = useResponsiveColumns([
    { maxWidth: 640, columns: 1 },
    { maxWidth: 1024, columns: 2 },
    { maxWidth: Infinity, columns: 3 },
  ]);

  const rows = [];

  for (let i = 0; i < paginatedData.length; i += columns) {
    rows.push(paginatedData.slice(i, i + columns));
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <section ref={sectionRef} className={styles.catalogContainer}>
      <div className={`${styles.hero} ${isInView ? 'slide-down' : ''}`}>
        <InfoHeroBanner />
      </div>

      <div
        className={`${styles.filter} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: '0.2s' }}
      >
        <InfoFilterBar />
      </div>

      <div className={styles.produkGrid}>
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className={styles.produkRow}>
            {row.map((info, itemIndex) => {
              const stage = rowIndex + itemIndex;

              return (
                <div
                  key={info.id}
                  className={`${styles.produkCard} ${isInView ? 'slide-down' : ''}`}
                  style={{
                    animationDelay: `${0.3 + stage * 0.3}s`,
                  }}
                >
                  <InfoCard info={info} />
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className={styles.paginationWrapper}>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={9}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </section>
  );
}
