import { useParams, useNavigate } from 'react-router-dom';

import UserHeaderCard from '@/features/user/components/UserHeaderCard/UserHeaderCard';
import UserPersonalInfoCard from '@/features/user/components/UserPersonalInfoCard/UserPersonalInfoCard';
import UserAccountInfoCard from '@/features/user/components/UserAccountInfoCard/UserAccountInfoCard';
import UserActivityTable from '@/features/user/components/UserActivityTable/UserActivityTable';
import UserAccessRightsCard from '@/features/user/components/UserAccessRightsCard/UserAccessRightsCard';
import { MOCK_USERS } from '../UserManagement/userData';
import styles from './UserDetail.module.css';

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const userData = MOCK_USERS.find((user) => user.id === id);

  if (!userData) {
    return <div>Pengguna tidak ditemukan.</div>;
  }

  return (
    <div className={styles.container}>
      <UserHeaderCard user={userData} onBack={() => navigate(-1)} />

      <div className={styles.twoColumnGrid}>
        <UserPersonalInfoCard user={userData} />
        <UserAccountInfoCard user={userData} />
      </div>

      <div className={styles.bottomGrid}>
        <UserActivityTable activities={userData.activityHistory} />
        <UserAccessRightsCard modules={userData.accessModules} />
      </div>
    </div>
  );
}
