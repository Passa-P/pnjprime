import useAuth from '@/features/auth/hooks/useAuth';
import ProfileHero from '@/features/profile/components/view/ProfileHero/ProfileHero';
import ProfileInfoSection from '@/features/profile/components/view/ProfileInfoSection/ProfileInfoSection';
import ProfileActivitySection from '@/features/profile/components/view/ProfileActivitySection/ProfileActivitySection';
import ProfileExternalInfoSection from '@/features/profile/components/view/ProfileExternalInfoSection/ProfileExternalInfoSection';
import UserDocumentsCard from '@/features/profile/components/view/UserDocumentsCard/UserDocumentsCard';
import UploadDocumentForm from '@/features/profile/components/view/UploadDocumentForm/UploadDocumentForm';
import ProfileBackground from '@/features/profile/components/view/ProfileBackground/ProfileBackground';
import avatarImg from '@/assets/images/avatar-placeholder.png';
import styles from './ProfilePage.module.css';

const MOCK_USER_ACTIVITIES = [
  {
    id: 'act-1',
    title: 'Booking Lab Dibuat',
    description:
      'FE-SEM-EDX (Field Emission-Scanning Electron Microscope - Energy Dispersive X-Ray Spectroscopy)',
    timeAgo: '1 bulan yang lalu',
    type: 'blue',
  },
  {
    id: 'act-2',
    title: 'Login terakhir',
    description: 'Login dari IP: 114.12.3.32',
    timeAgo: '1 bulan yang lalu',
    type: 'green',
  },
];

const MOCK_USER_DOCUMENTS = [
  {
    id: 'doc-1',
    name: 'Identity Document',
    docNumber: '5555555',
    status: 'Verified',
    fileAvailable: true,
    downloadUrl: '#',
  },
  {
    id: 'doc-2',
    name: 'NPWP Document',
    docNumber: '5555555',
    status: 'Verified',
    fileAvailable: true,
    downloadUrl: '#',
  },
];

export default function ProfilePage() {
  const { user } = useAuth();

  const profileData = {
    fullName: user?.name || user?.nama_user || 'Putra Nugraha',
    email: user?.email || 'Putrangr@gmail.com',
    username: user?.username || 'Putrangr',
    phone: user?.noTelp || user?.no_telp || '08232124238',
    nipNim: user?.nipNim || user?.nim || user?.nip || '2407411070',
    joinedDate: user?.joinedDate || '06 Sep 2026',
    avatar: user?.avatar || avatarImg,
    userCategory: user?.userCategory || 'eksternal', // 'civitas_pnj' | 'eksternal'
    userType: 'Individual',
    identityNumber: '5555555',
    address: 'Jl. Keramat',
    npwpNumber: '5555555',
  };

  const isCivitas = profileData.userCategory === 'civitas_pnj';

  return (
    <div className={styles.pageContainer}>
      <ProfileBackground />

      <div className={styles.contentWrapper}>
        <ProfileHero profileData={profileData} />

        {isCivitas ? (
          /* Single Column untuk Civitas PNJ */
          <ProfileInfoSection profileData={profileData} />
        ) : (
          /* 2 Column Layout untuk External User */
          <div className={styles.twoColumnGrid}>
            <ProfileInfoSection profileData={profileData} />
            <ProfileExternalInfoSection profileData={profileData} />

            <UserDocumentsCard documents={MOCK_USER_DOCUMENTS} />
            <UploadDocumentForm />
          </div>
        )}

        {/* Aktivitas Terbaru */}
        <ProfileActivitySection activities={MOCK_USER_ACTIVITIES} />
      </div>
    </div>
  );
}
