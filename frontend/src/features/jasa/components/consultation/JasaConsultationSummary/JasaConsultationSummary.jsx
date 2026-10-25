import { Tag } from 'lucide-react';

import Card from '@/components/ui/Card/Card';
import jasaImg from '@/assets/images/jasa-image.png';
import styles from './JasaConsultationSummary.module.css';

const STEPS = [
  {
    step: 1,
    title: 'Formulir Diterima',
    desc: 'Tim kami memverifikasi kebutuhan proyek Anda.',
  },
  {
    step: 2,
    title: 'Penjadwalan Konsultasi',
    desc: 'Jadwal dikonfirmasi dari preferensi yang Anda pilih.',
  },
  {
    step: 3,
    title: 'Sesi Konsultasi',
    desc: 'Diskusi teknis dan asesmen bersama tim ahli.',
  },
  {
    step: 4,
    title: 'Project Scope',
    desc: 'Dokumen ruang lingkup & estimasi nilai proyek disiapkan.',
  },
];

export default function JasaConsultationSummary() {
  return (
    <div className={styles.summaryContainer}>
      <Card className={styles.infoCard} variant="noBoder">
        <div className={styles.imageWrapper}>
          <img src={jasaImg} alt="Nama Jasa" className={styles.image} />
        </div>
        <div className={styles.infoContent}>
          <h3 className={styles.jasaTitle}>Nama Jasa</h3>
          <div className={styles.typeWrapper}>
            <div className={styles.iconBox}>
              <Tag size={16} />
            </div>
            <span className={styles.typeText}>Jenis Jasa</span>
          </div>
          <p className={styles.jasaDesc}>
            Layanan manufaktur aditif menggunakan ARBURG Freeformer 750-3X untuk
            menghasilkan komponen tiga dimensi dengan teknologi Additive
            Freeforming (AKF) berbasis material pellet. Teknologi ini
            memungkinkan pembuatan prototipe, komponen fungsional, dan produk
            dengan geometri kompleks secara presisi. Material yang tersedia
            meliputi PLLA, TPU, dan ABS, dengan pilihan material disesuaikan
            dengan kebutuhan aplikasi dan karakteristik komponen yang
            diinginkan.
          </p>
        </div>
      </Card>

      <div className={styles.stickyTrack}>
        <Card className={styles.stepsCard} variant="noBorder">
          <span className={styles.stepsHeader}>PROSES SELANJUTNYA</span>
          <div className={styles.stepsList}>
            {STEPS.map((item) => (
              <div key={item.step} className={styles.stepItem}>
                <div className={styles.stepBadge}>{item.step}</div>
                <div className={styles.stepText}>
                  <strong>{item.title}</strong>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
