import { useEffect } from 'react';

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

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <section className={styles.catalogContainer}>
      <InfoHeroBanner />

      <InfoFilterBar />

      <div className={styles.productGrid}>
        {paginatedData.map((info) => (
          <InfoCard key={info.id} info={info} />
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
