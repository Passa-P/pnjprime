import Card from '@/components/ui/Card/Card';
import Input from '@/components/ui/Input/Input';
import styles from './InfoHeroBanner.module.css';

const InfoHeroBanner = () => {
  return (
    <Card variant="greenTinted">
      <section className={styles.hero}>
        <h1 className={styles.title}>INFORMASI</h1>

        <p className={styles.subtitle}>
          Temukan berbagai informasi terkait produk dan layanan PNJ PRIME.
        </p>

        <div className={styles.search}>
          <Input
            placeholder="Cari informasi..."
            type="search"
          />
        </div>
      </section>
    </Card>
  );
};

export default InfoHeroBanner;