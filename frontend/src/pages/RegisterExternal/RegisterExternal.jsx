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
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className={`container ${styles.pageWrapper}`}>
      {/* Top Header */}
      <div className={styles.headerSection}>
        <button
          type="button"
          className={styles.backBtn}
          onClick={() => navigate(ROUTES.REGISTER)}
        >
          <ArrowLeft size={16} />
          Kembali ke pilih cara pendaftaran
        </button>
        <p className={`darkYellow ${styles.categoryTag}`}>
          Pendaftaran pengguna eksternal
        </p>
        <h1>Buat akun</h1>
        <p className={styles.description}>
          Lengkapi data sesuai profil Anda. Pastikan informasi dan dokumen yang
          diunggah valid agar proses verifikasi berjalan lancar.
        </p>
      </div>

      {/* Grid 2 Column */}
      <div className={styles.contentGrid}>
        <AccountTypeCard selectedType={accountType} onSelect={setAccountType} />

        <ExternalRegisterForm
          accountType={accountType}
          formData={formData}
          onChange={handleFormChange}
        />
      </div>
    </div>
  );
}
