import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import UserPersonalInfoForm from '@/features/user/components/UserPersonalInfoForm/UserPersonalInfoForm';
import UserAccountInfoForm from '@/features/user/components/UserAccountInfoForm/UserAccountInfoForm';
import { ROUTES } from '@/constants/routes.constants';
import styles from './UserCreate.module.css';

export default function UserCreate() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    userId: 'PNJ-2024-005',
    email: '',
    phone: '',
    identityNumber: '',
    role: '',
    password: '',
    confirmPassword: '',
    isActive: true,
    sendActivationEmail: true,
  });

  const [errors, setErrors] = useState({
    confirmPassword: '',
  });

  const handleFormChange = (key, value) => {
    setFormData((prev) => {
      const updated = { ...prev, [key]: value };

      // Validasi konfirmasi password
      if (
        (key === 'confirmPassword' || key === 'password') &&
        updated.confirmPassword
      ) {
        if (updated.confirmPassword !== updated.password) {
          setErrors({ confirmPassword: 'Password tidak cocok' });
        } else {
          setErrors({ confirmPassword: '' });
        }
      }

      return updated;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: 'Password tidak cocok' });
      return;
    }

    console.log('Simpan User:', formData);
    navigate(ROUTES.USER_MANAGEMENT);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.container}>
      <UserPersonalInfoForm
        formData={formData}
        onFormChange={handleFormChange}
      />

      <UserAccountInfoForm
        formData={formData}
        errors={errors}
        onFormChange={handleFormChange}
      />

      <div className={styles.actionCard}>
        <Button
          type="button"
          variant="outlineYellowDarkText"
          onClick={() => navigate(ROUTES.USER_MANAGEMENT)}
        >
          <ArrowLeft size={16} />
          Batal
        </Button>

        <Button type="submit" variant="blue">
          <Save size={16} />
          Simpan Pengguna
        </Button>
      </div>
    </form>
  );
}
