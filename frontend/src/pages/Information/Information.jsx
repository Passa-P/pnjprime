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
  return (
    <section className={styles.catalogContainer}>
      <InfoHeroBanner />

      <InfoFilterBar />

      <div className={styles.productGrid}>
        {mockInfo.map((info) => (
          <InfoCard key={info.id} info={info} />
        ))}
      </div>
    </section>
  );
}