import ProdukCard from '@/features/produk/components/shared/ProdukCard/ProdukCard';
import RuanganCard from '@/features/ruangan/components/shared/RuanganCard/RuanganCard';
import styles from './PopularCatalog.module.css';

const produk = [
  {
    id: 1,
    layananType: 'produkOrder',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
  {
    id: 2,
    layananType: 'ruanganBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/ruangan-image.png',
  },
  {
    id: 3,
    layananType: 'produkBooking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
  {
    id: 4,
    layananType: 'produkOrder',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
  {
    id: 5,
    layananType: 'ruanganBooking',
    type: 'Jenis Ruangan',
    name: 'Nama Ruang',
    category: 'Nama Ruang',
    capacity: '10',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/ruangan-image.png',
  },
  {
    id: 6,
    layananType: 'produkBooking',
    type: 'Jenis Produk',
    department: 'Jurusan',
    name: 'Nama Produk',
    category: 'Nama Produk',
    location: 'PUT Ruang 301',
    price: 'Rp550.000',
    orders: '100+ pesanan',
    description:
      'Alat untuk menentukan struktur kristal dari bahan padat dengan menganalisis pola difraksi sinar-X.',
    image: '/src/assets/images/produk-image.png',
  },
];

export default function PopularCatalog() {
  return (
    <section id="popular-catalog" className={styles.sectionContainer}>
      <div className={styles.headerGroup}>
        <h2>Paling Sering Digunakan</h2>
        <p>Layanan yang paling banyak dipesan pengguna PNJ PRIME</p>
      </div>

      <div className={styles.produkGrid}>
        {produk.map((item) =>
          item.layananType === 'produkOrder' ||
          item.layananType === 'produkBooking' ? (
            <ProdukCard key={item.id} item={item} />
          ) : (
            <RuanganCard key={item.id} item={item} />
          )
        )}
      </div>
    </section>
  );
}
