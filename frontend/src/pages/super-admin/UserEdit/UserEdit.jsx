import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import UserHeaderCard from '@/features/user/components/UserHeaderCard/UserHeaderCard';
import UserPersonalInfoForm from '@/features/user/components/UserPersonalInfoForm/UserPersonalInfoForm';
import UserAccountInfoForm from '@/features/user/components/UserAccountInfoForm/UserAccountInfoForm';
import { MOCK_USERS } from '../UserManagement/userData';
import { ROUTES } from '@/constants/routes.constants';
import styles from './UserEdit.module.css';

export default function UserEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const existingUser = MOCK_USERS.find((user) => user.id === id);

  const [formData, setFormData] = useState(() => ({
    ...existingUser,
    userId: existingUser?.id || '',
    identityNumber: existingUser?.nipNim || '',
    password: '',
    confirmPassword: '',
    isActive: existingUser?.status === 'active',
    sendActivationEmail: true,
  }));

  const [errors, setErrors] = useState({
    confirmPassword: '',
  });

  if (!existingUser) {
    return <div>Pengguna tidak ditemukan.</div>;
  }

  const handleFormChange = (key, value) => {
    setFormData((prev) => {
      const updated = { ...prev, [key]: value };

      if (
        (key === 'confirmPassword' || key === 'password') &&
        updated.confirmPassword
      ) {
        if (updated.confirmPassword !== updated.password) {
          setErrors({ confirmPassword: 'Password tidak cocok.' });
        } else {
          setErrors({ confirmPassword: '' });
        }
      }

      return updated;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password && formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: 'Password tidak cocok.' });
      return;
    }

    console.log('Update User:', formData);
    navigate(ROUTES.USER_MANAGEMENT);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.container}>
      <UserHeaderCard
        user={formData}
        variant="edit"
        onBack={() => navigate(-1)}
      />

      <UserPersonalInfoForm
        formData={formData}
        onFormChange={handleFormChange}
        variant="edit"
      />

      <UserAccountInfoForm
        formData={formData}
        errors={errors}
        onFormChange={handleFormChange}
        variant="edit"
      />

      <div className={styles.actionCard}>
        <Button
          type="button"
          variant="outlineYellowDarkText"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={16} />
          Batal
        </Button>

        <Button type="submit" variant="purple">
          <Save size={16} />
          Simpan Perubahan
        </Button>
      </div>
    </form>
  );
}
