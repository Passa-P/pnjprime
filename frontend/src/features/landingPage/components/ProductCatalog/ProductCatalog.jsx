import { PackageSearch, MapPin } from 'lucide-react';
import Card from '@/components/ui/Card/Card';
import styles from './ProductCatalog.module.css';

const products = [
  {
    id: 1,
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
    id: 3,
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
    id: 6,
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

export default function ProductCatalog() {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.headerGroup}>
        <h2>Paling Sering Digunakan</h2>
        <p>Layanan yang paling banyak dipesan pengguna PNJ PRIME.</p>
      </div>

      <div className={styles.productGrid}>
        {products.map((item) => (
          <Card key={item.id} variant="default" className={styles.productCard}>
            {/* Image & Badges */}
            <div className={styles.imageWrapper}>
              <img
                src={item.image}
                alt={item.name}
                className={styles.productImage}
              />
              <div className={styles.badgeWrapper}>
                <span className={styles.badgeType}>{item.type}</span>
                <span className={styles.badgeDept}>{item.department}</span>
              </div>
            </div>

            {/* Product Info */}
            <div className={styles.productInfo}>
              <h3>{item.name}</h3>

              <div className={styles.metaRow}>
                <PackageSearch size={14} className={styles.metaIcon} />
                <span>{item.category}</span>
              </div>

              <div className={styles.metaRow}>
                <MapPin size={14} className={styles.metaIcon} />
                <span>{item.location}</span>
              </div>

              {/* Price & Orders */}
              <div className={styles.priceRow}>
                <span className="price">{item.price}</span>
                <span className={styles.orders}>{item.orders}</span>
              </div>

              {/* Description */}
              <p className={styles.description}>{item.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
