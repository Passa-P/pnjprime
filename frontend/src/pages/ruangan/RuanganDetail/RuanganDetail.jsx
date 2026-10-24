import { useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';

import RuanganDetailTabs from '@/features/ruangan/components/shared/RuanganDetailTabs/RuanganDetailTabs';
import RuanganDetailSummary from '@/features/ruangan/components/shared/RuanganDetailSummary/RuanganDetailSummary';
import ImageGallery from '@/components/ui/ImageGallery/ImageGallery';

import styles from './RuanganDetail.module.css';

const ruanganImages = [
  '/src/assets/images/ruangan-image.png',
  '/src/assets/images/ruangan-image-2.png',
  '/src/assets/images/ruangan-image-3.png',
  '/src/assets/images/ruangan-image-4.png',
];

const mockRuangan = {
  id: 1,
  name: 'Nama Ruangan',
  duration: 'Full Day',
  timeRange: '07:00 - 17:00',
  price: 'Rp 550.000',
  ruanganInfo: {
    facility: 'Ruang Rapat',
    type: 'Ruang Rapat',
    capacity: '10 orang',
    location: 'Gedung PUT Lt4',
  },

  description: {
    title:
      'Flipper Zero - Portable Multi-Tool untuk Pentesting, Elektronik & Keamanan Siber',
    text: 'Flipper Zero adalah perangkat multi-tool portabel berukuran saku yang dirancang khusus untuk para pengembang, profesional keamanan siber (pentesters), hingga antusias teknologi. Dengan tampilan khas beranimasi maskot lumba-lumba virtual, Flipper Zero menggabungkan berbagai protokol nirkabel dan komunikasi hardware dalam satu alat yang ringkas dan mandiri.',
    features: [
      'Transceiver Sub-1 GHz: Membaca, menyimpan, dan mensimulasikan sinyal radio (315 MHz - 915 MHz).',
      'NFC & 125 kHz RFID: Membaca, memindai, dan menduplikat kartu akses.',
      'Pemancar & Penerima Inframerah (IR): Berfungsi sebagai remote universal.',
      'iButton (1-Wire): Membaca dan meniru kunci fisik kontak 1-Wire.',
      'Pin GPIO & BadUSB: Terhubung langsung ke hardware luar.',
      'Desain Otonom: Dilengkapi layar monokrom, D-pad 5 arah, baterai tahan lama, serta slot MicroSD tanpa perlu koneksi ke laptop atau smartphone saat digunakan.',
    ],
  },

  reviewsStats: {
    average: '4.9',
    totalReviews: '56',
    bars: [
      { stars: 5, percentage: 90, count: 51 },
      { stars: 4, percentage: 8, count: 4 },
      { stars: 3, percentage: 0, count: 0 },
      { stars: 2, percentage: 2, count: 1 },
      { stars: 1, percentage: 0, count: 0 },
    ],

    items: [
      {
        id: 1,
        author: 'Putra',
        date: '12 Sep 2026',
        comment: 'Pengguna tidak menambahkan komentar.',
      },
      {
        id: 2,
        author: 'Putra',
        date: '12 Sep 2026',
        comment: 'Pengguna tidak menambahkan komentar.',
      },
      {
        id: 3,
        author: 'Putra',
        date: '12 Sep 2026',
        comment: 'Pengguna tidak menambahkan komentar.',
      },
    ],
  },
};

const availabilityData = {
  1: 'booked',
  2: 'available',
  3: 'available',
  4: 'available',
  5: 'booked',
  6: 'available',
  7: 'available',
  8: 'booked',
  9: 'booked',
  10: 'available',
  11: 'booked',
  12: 'available',
  13: 'available',
  14: 'available',
  15: 'booked',
  16: 'booked',
  17: 'booked',
  18: 'available',
  19: 'available',
  20: 'available',
  21: 'booked',
  22: 'available',
  23: 'booked',
  24: 'available',
  25: 'booked',
  26: 'available',
  27: 'booked',
  28: 'booked',
  29: 'booked',
  30: 'booked',
  31: 'available',
};

export default function RuanganDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const handleBooking = () => {
    const ruanganId = id || mockRuangan.id;

    navigate(ROUTES.RUANGAN_BOOKING.replace(':id', ruanganId));
  };

  return (
    <div className={`container ${styles.pageWrapper}`}>
      <div className={styles.detailGrid}>
        <div className={styles.leftColumn}>
          <ImageGallery images={ruanganImages} badges={['Jenis Ruangan']} />

          <div className={styles.tabSection}>
            <RuanganDetailTabs
              description={mockRuangan.description}
              availabilityData={availabilityData}
              reviewsStats={mockRuangan.reviewsStats}
            />
          </div>
        </div>

        <div className={styles.rightColumn}>
          <RuanganDetailSummary
            name={mockRuangan.name}
            duration={mockRuangan.duration}
            timeRange={mockRuangan.timeRange}
            price={mockRuangan.price}
            ruanganInfo={mockRuangan.ruanganInfo}
            onBooking={handleBooking}
          />
        </div>
      </div>
    </div>
  );
}
