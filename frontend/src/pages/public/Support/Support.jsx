import useInView from '@/hooks/useInView';

import ContactInfo from '@/features/support/components/ContactInfo/ContactInfo';
import ContactForm from '@/features/support/components/ContactForm/ContactForm';
import styles from './Support.module.css';

export default function Support() {
  const { ref: sectionRef, isInView } = useInView();

  return (
    <div ref={sectionRef} className={styles.pageWrapper}>
      <section className={styles.heroSection}>
        <div
          className={`${styles.heroContent} ${styles.supportItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.3s' }}
        >
          <h1 className={styles.heroTitle}>
            <span className={styles.highlight}>Hubungi</span> PNJ PRIME
          </h1>
          <p className={styles.heroSubtitle}>
            Kami siap membantu Anda. Sampaikan pertanyaan, kebutuhan, atau ide
            kolaborasi Anda melalui informasi kontak di bawah ini.
          </p>
        </div>

        <div
          className={`${styles.heroImageWrapper} ${styles.supportItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.6s' }}
        >
          <img
            src="/src/assets/images/support-illustration.png"
            alt="Hubungi PNJ PRIME"
            className={styles.heroImage}
          />
        </div>
      </section>

      <section className={styles.mainSection}>
        <div className={styles.gridContainer}>
          <div
            className={`${styles.leftColumn} ${styles.supportItem} ${isInView ? 'slide-down' : ''}`}
            style={{ animationDelay: '0.6s' }}
          >
            <ContactInfo />
          </div>

          <div
            className={`${styles.rightColumn} ${styles.supportItem} ${isInView ? 'slide-down' : ''}`}
            style={{ animationDelay: '0.9s' }}
          >
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
