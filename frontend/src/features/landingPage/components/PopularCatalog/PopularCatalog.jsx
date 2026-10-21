import ProductCard from '@/features/product/components/shared/ProductCard/ProductCard';
import RoomCard from '@/features/room/components/shared/RoomCard/RoomCard';
import styles from './PopularCatalog.module.css';

const products = [
  {
    id: 1,
    offeringsType: 'productOrder',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/product-image.png',
  },
  {
    id: 2,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 3,
    offeringsType: 'productBooking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/product-image.png',
  },
  {
    id: 4,
    offeringsType: 'productOrder',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/product-image.png',
  },
  {
    id: 5,
    offeringsType: 'roomBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/room-image.png',
  },
  {
    id: 6,
    offeringsType: 'productBooking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/product-image.png',
  },
];

export default function PopularCatalog() {
  return (
    <section id="popular-catalog" className={styles.sectionContainer}>
      <div className={styles.headerGroup}>
        <h2>Paling Sering Digunakan</h2>
        <p>Layanan yang paling banyak dipesan pengguna PNJ PRIME</p>
      </div>

      <div className={styles.productGrid}>
        {products.map((item) =>
          item.offeringsType === 'productOrder' ||
          item.offeringsType === 'productBooking' ? (
            <ProductCard key={item.id} item={item} />
          ) : (
            <RoomCard key={item.id} item={item} />
          )
        )}
      </div>
    </section>
  );
}
