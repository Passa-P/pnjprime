import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ROUTES } from '@/constants/routes.constants';

import AccountTypeCard from '@/features/auth/components/AccountTypeCard/AccountTypeCard';
import ExternalRegisterForm from '@/features/auth/components/ExternalRegisterForm/ExternalRegisterForm';

import styles from './RegisterExternal.module.css';

export default function RegisterExternal() {
  const navigate = useNavigate();
  const [accountType, setAccountType] = useState('perorangan');

  return (
    <div className={`container ${styles.pageWrapper}`}>
      {/* Top Header */}
      <div className={styles.headerSection}>
        <button
          type="button"
          className={`${styles.backBtn} ${styles.animateItem} slide-down`}
          style={{ animationDelay: '0.3s' }}
          onClick={() => navigate(ROUTES.REGISTER)}
        >
          <ArrowLeft size={16} />
          Kembali ke pilih cara pendaftaran
        </button>

        <p
          className={`darkYellow ${styles.categoryTag} ${styles.animateItem} slide-down`}
          style={{ animationDelay: '0.3s' }}
        >
          Pendaftaran pengguna eksternal
        </p>

        <h1
          className={`${styles.animateItem} slide-down`}
          style={{ animationDelay: '0.6s' }}
        >
          Buat akun
        </h1>

        <p
          className={`${styles.description} ${styles.animateItem} slide-down`}
          style={{ animationDelay: '0.6s' }}
        >
          Lengkapi data sesuai profil Anda. Pastikan informasi dan dokumen yang
          diunggah valid agar proses verifikasi berjalan lancar.
        </p>
      </div>

      {/* Grid 2 Column */}
      <div className={styles.contentGrid}>
        <div
          className={`${styles.animateItem} slide-down`}
          style={{ animationDelay: '0.9s' }}
        >
          <AccountTypeCard
            selectedType={accountType}
            onSelect={setAccountType}
          />
        </div>

        <div
          className={`${styles.animateItem} slide-down`}
          style={{ animationDelay: '0.9s' }}
        >
          <ExternalRegisterForm accountType={accountType} />
        </div>
      </div>
    </div>
  );
}
