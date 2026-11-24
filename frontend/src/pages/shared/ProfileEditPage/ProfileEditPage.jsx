import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import useInView from '@/hooks/useInView';
import useAuth from '@/features/auth/hooks/useAuth';
import ProfileHero from '@/features/profile/components/view/ProfileHero/ProfileHero';
import ProfileBackground from '@/features/profile/components/view/ProfileBackground/ProfileBackground';
import ProfileInfoForm from '@/features/profile/components/management/ProfileInfoForm/ProfileInfoForm';
import ProfilePasswordForm from '@/features/profile/components/management/ProfilePasswordForm/ProfilePasswordForm';
import ProfileExternalInfoForm from '@/features/profile/components/management/ProfileExternalInfoForm/ProfileExternalInfoForm';
import avatarImg from '@/assets/images/avatar-placeholder.png';
import styles from './ProfileEditPage.module.css';

export default function ProfileEditPage() {
  const location = useLocation();
  const { ref: sectionRef, isInView } = useInView();

  useEffect(() => {
    const sectionId = location.hash.slice(1);

    if (!sectionId) return;

    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }, [location.hash]);

  const { user } = useAuth();

  const profileData = {
    name: user?.name || user?.nama_user || 'Putrangr',
    fullName: user?.name || user?.nama_user || 'Putra Nugraha',
    email: user?.email || 'Putrangr@gmail.com',
    username: user?.username || 'Putrangr',
    phone: user?.noTelp || user?.no_telp || '085930176783',
    nipNim: user?.nipNim || user?.nim || user?.nip || '2407411070',
    joinedDate: user?.joinedDate || '06 Sep 2026',
    avatar: user?.avatar || avatarImg,
    userCategory: user?.userCategory || 'eksternal', // 'civitas_pnj' | 'eksternal'
    // Properti Eksternal
    userType: user?.userType || 'Individual',
    identityNumber: user?.identityNumber || '224221123',
    address: user?.address || 'Jl.Keramat',
    npwpNumber: user?.npwpNumber || '224221123',
  };

  const isCivitas = profileData.userCategory === 'civitas_pnj';

  return (
    <div className={styles.pageContainer}>
      <ProfileBackground />

      <div ref={sectionRef} className={styles.contentWrapper}>
        <div
          className={`${styles.profileItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.1s' }}
        >
          <ProfileHero profileData={profileData} variant="edit" />
        </div>

        <div
          id="informasi-dasar"
          className={`${styles.scrollTarget} ${styles.profileItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.3s' }}
        >
          <ProfileInfoForm profileData={profileData} />
        </div>

        {!isCivitas && (
          <div
            id="informasi-eksternal"
            className={`${styles.scrollTarget} ${styles.profileItem} ${isInView ? 'slide-down' : ''}`}
            style={{ animationDelay: '0.5s' }}
          >
            <ProfileExternalInfoForm />
          </div>
        )}

        <div
          id="ubah-password"
          className={`${styles.scrollTarget} ${styles.profileItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: isCivitas ? '0.5s' : '0.7s' }}
        >
          <ProfilePasswordForm />
        </div>
      </div>
    </div>
  );
}
