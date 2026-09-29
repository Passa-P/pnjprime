import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import { GraduationCap, ExternalLink, ArrowRight } from 'lucide-react';
import styles from './RegisterSelection.module.css';

export default function RegisterSelection() {
  const handleSsoRegister = () => {
    // Logic/redirect SSO PNJ nantinya di sini
  };

  const handleExternalRegister = () => {
    // Logic/redirect Form Eksternal nantinya di sini
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Pilih Cara Pendaftaran</h1>
        <p>Daftar menggunakan jenis akun yang sesuai dengan profil Anda.</p>
      </div>

      <div className={styles.cardGrid}>
        {/* Card 1: SSO */}
        <Card variant="greenGradient" className={styles.optionCard}>
          <div className={styles.cardHeader}>
            <div className={styles.iconWrapper}>
              <GraduationCap />
            </div>
            <span className={styles.badge}>SSO PNJ</span>
          </div>

          <h2 className="white">Civitas Akademika PNJ</h2>
          <p className="white">
            Untuk mahasiswa, dosen, dan tenaga kependidikan Politeknik Negeri
            Jakarta.
          </p>

          <ul className={styles.featureList}>
            <li>
              <span className={styles.checkCircle}>✓</span>
              <span>Gunakan akun SSO PNJ aktif</span>
            </li>
            <li>
              <span className={styles.checkCircle}>✓</span>
              <span>Data profil Terhubung otomatis</span>
            </li>
          </ul>

          <Button
            variant="yellow"
            onClick={handleSsoRegister}
            className={styles.actionBtn}
            icon="arrow"
          >
            Daftar dengan SSO PNJ
          </Button>
        </Card>

        {/* Card 2: Pengguna Eksternal */}
        <Card variant="greenTinted" className={styles.optionCard}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconWrapper} ${styles.externalIcon}`}>
              <ExternalLink />
            </div>
            <span className={styles.badge}>NON-PNJ</span>
          </div>

          <h2 className="darkYellow">Pengguna Eksternal</h2>
          <p className="darkYellow">
            Untuk individu, perusahaan, atau institusi pendidikan di luar PNJ.
          </p>

          <ul className={styles.featureList}>
            <li>
              <span className={styles.checkCircle}>✓</span>
              <span>Siapkan dokumen identitas</span>
            </li>
            <li>
              <span className={styles.checkCircle}>✓</span>
              <span>Verifikasi akun melalui email</span>
            </li>
          </ul>

          <Button
            variant="outlineYellow"
            onClick={handleExternalRegister}
            className={styles.actionBtn}
            icon="arrow"
          >
            Daftar sebagai Eksternal
          </Button>
        </Card>
      </div>

      <div className={styles.footerText}>
        <span>Sudah memiliki akun? </span>
        <Link to={ROUTES.LOGIN} className={styles.LoginLink}>
          Masuk ke akun <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  );
}
