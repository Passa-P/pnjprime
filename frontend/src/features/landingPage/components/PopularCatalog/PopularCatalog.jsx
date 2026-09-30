import ProductCard from '@/features/product/components/ProductCard/ProductCard';
import RoomCard from '@/features/room/components/RoomCard/RoomCard';
import styles from './PopularCatalog.module.css';

const products = [
  {
    id: 1,
    serviceType: 'product',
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
    serviceType: 'room',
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
    serviceType: 'product',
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
    serviceType: 'product',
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
    serviceType: 'room',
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
    serviceType: 'product',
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
    <section className={styles.sectionContainer}>
      <div className={styles.headerGroup}>
        <h2>Paling Sering Digunakan</h2>
        <p>Layanan yang paling banyak dipesan pengguna PNJ PRIME</p>
      </div>

      <div className={styles.productGrid}>
        {products.map((item) =>
          item.serviceType === 'product' ? (
            <ProductCard key={item.id} item={item} />
          ) : (
            <RoomCard key={item.id} item={item} />
          )
        )}
      </div>
    </section>
  );
}
