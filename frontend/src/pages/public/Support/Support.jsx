import ContactInfo from '@/features/support/components/ContactInfo/ContactInfo';
import ContactForm from '@/features/support/components/ContactForm/ContactForm';
import styles from './Support.module.css';

export default function Support() {
  return (
    <div className={styles.pageWrapper}>
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            <span className={styles.highlight}>Hubungi</span> PNJ PRIME
          </h1>
          <p className={styles.heroSubtitle}>
            Kami siap membantu Anda. Sampaikan pertanyaan, kebutuhan, atau ide
            kolaborasi Anda melalui informasi kontak di bawah ini.
          </p>
        </div>
        <div className={styles.heroImageWrapper}>
          <img
            src="/src/assets/images/support-illustration.png"
            alt="Hubungi PNJ PRIME"
            className={styles.heroImage}
          />
        </div>
      </section>

      {/* Main Content Section */}
      <section className={styles.mainSection}>
        <div className={styles.gridContainer}>
          <div className={styles.leftColumn}>
            <ContactInfo />
          </div>
          <div className={styles.rightColumn}>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
