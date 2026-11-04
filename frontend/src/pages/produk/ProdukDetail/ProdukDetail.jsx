import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';

import ProdukDetailSummary from '@/features/produk/components/view/ProdukDetailSummary/ProdukDetailSummary';
import ProdukDetailTabs from '@/features/produk/components/view/ProdukDetailTabs/ProdukDetailTabs';
import ImageGallery from '@/components/ui/ImageGallery/ImageGallery';

import purchaseProduk from '@/features/produk/data/purchaseProduk';
import bookingProduk from '@/features/produk/data/bookingProduk';

import styles from './ProdukDetail.module.css';

const produkImages = [
  '/src/assets/images/produk-image.png',
  '/src/assets/images/produk-image-2.png',
  '/src/assets/images/produk-image-3.png',
  '/src/assets/images/produk-image-4.png',
];

const produkBookingImages = [
  '/src/assets/images/produk-pengujian-image.png',
  '/src/assets/images/produk-pengujian-image-2.png',
  '/src/assets/images/produk-pengujian-image-3.png',
  '/src/assets/images/produk-pengujian-image-4.png',
];

const mockProduk = {
  id: 1,
  name: 'Flipper Zero',
  orders: 144,
  price: 'Rp 550.000',

  availabilityData: {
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

  specification: [
    {
      title: 'Spesifikasi',
      items: [
        {
          label: 'Merk',
          value: 'Flipper Devices Inc.',
        },
        {
          label: 'Model',
          value:
            'Flipper Zero Multi-Tool Portable for Pentesting and Hardware Development',
        },
      ],
    },
    {
      title: 'Spesifikasi Teknis',
      items: [
        {
          label: 'Prosesor',
          value: 'Dual-core ARM Cortex-M4 (64 MHz) dan Cortex-M0+ (32 MHz)',
        },
        {
          label: 'Layar',
          value: 'Monochrome LCD 1.4 inch (128 x 64 piksel) dengan backlight',
        },
        {
          label: 'Sub-1 GHz Transceiver',
          value:
            'Chipset CC1101, mendukung frekuensi 315 MHz, 433 MHz, 868 MHz, dan 915 MHz',
        },
        {
          label: 'RFID & NFC',
          value: 'Low-Frequency 125 kHz & High-Frequency 13.56 MHz NFC',
        },
        {
          label: 'Infrared',
          value:
            'Transceiver 800–950 nm dengan pemancar TX 300 mW dan penerima 38 kHz.',
        },
        {
          label: 'Konektivitas & Ekspansi',
          value:
            'Bluetooth LE 5.4, USB 2.0 Type-C, iButton (1-Wire), dan Pin GPIO.',
        },
        {
          label: 'Penyimpanan',
          value: 'Slot Kartu MicroSD hingga 256 GB.',
        },
        {
          label: 'Baterai',
          value: 'LiPo 2100 mAh dengan daya tahan hingga 28 hari',
        },
      ],
    },
  ],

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

export default function ProdukDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { pathname } = useLocation();

  const layananType = pathname.startsWith(`${ROUTES.PRODUK_BOOKING_CATALOG}/`)
    ? 'produkBooking'
    : 'produkOrder';

  const produkList =
    layananType === 'produkBooking' ? bookingProduk : purchaseProduk;

  const selectedProduk = produkList.find((produk) => String(produk.id) === id);

  const handleOrder = (quantity) => {
    const produkId = id || mockProduk.id;

    if (layananType === 'produkBooking') {
      navigate(ROUTES.PRODUK_BOOKING.replace(':id', produkId));
    } else {
      navigate(ROUTES.PRODUK_ORDER.replace(':id', produkId), {
        state: { quantity },
      });
    }
  };

  return (
    <div className={`container ${styles.pageWrapper}`}>
      <div className={styles.detailGrid}>
        <div className={styles.leftColumn}>
          <ImageGallery
            images={
              layananType === 'produkBooking'
                ? produkBookingImages
                : produkImages
            }
            badges={['Jenis Produk', 'Jurusan']}
            availabilityStatus={
              layananType === 'produkOrder'
                ? selectedProduk?.availabilityStatus
                : null
            }
          />

          <div className={styles.tabSection}>
            <ProdukDetailTabs
              description={mockProduk.description}
              specification={mockProduk.specification}
              reviewsStats={mockProduk.reviewsStats}
              layananType={layananType}
              availabilityData={mockProduk.availabilityData}
            />
          </div>
        </div>

        <div className={styles.rightColumn}>
          <ProdukDetailSummary
            name={mockProduk.name}
            orders={mockProduk.orders}
            price={mockProduk.price}
            stock={selectedProduk.stock}
            layananType={layananType}
            onOrder={handleOrder}
          />
        </div>
      </div>
    </div>
  );
}
