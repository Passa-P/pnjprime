import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

import useInView from '@/hooks/useInView';
import useAuth from '@/features/auth/hooks/useAuth';
import apiClient from '@/lib/apiClient';
import ProfileHero from '@/features/profile/components/view/ProfileHero/ProfileHero';
import ProfileBackground from '@/features/profile/components/view/ProfileBackground/ProfileBackground';
import ProfileInfoForm from '@/features/profile/components/management/ProfileInfoForm/ProfileInfoForm';
import ProfilePasswordForm from '@/features/profile/components/management/ProfilePasswordForm/ProfilePasswordForm';
import ProfileExternalInfoForm from '@/features/profile/components/management/ProfileExternalInfoForm/ProfileExternalInfoForm';
import avatarImg from '@/assets/images/avatar-placeholder.png';
import styles from './ProfileEditPage.module.css';

const formatJoinDate = (value) => {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export default function ProfileEditPage() {
  const location = useLocation();
  const { ref: sectionRef, isInView } = useInView();
  const { user } = useAuth();

  const [profil, setProfil] = useState(null);
  const [loaded, setLoaded] = useState(false);

  // Data profil dari server; useAuth hanya cadangan
  useEffect(() => {
    let alive = true;

    apiClient
      .get('/pemesan/profil')
      .then((res) => {
        if (alive) setProfil(res.data?.data ?? null);
      })
      .catch((err) => {
        console.error(
          'Gagal memuat profil:',
          err.response?.data || err.message
        );
      })
      .finally(() => {
        if (alive) setLoaded(true);
      });

    return () => {
      alive = false;
    };
  }, []);

  // Scroll ke section setelah form selesai dirender
  useEffect(() => {
    if (!loaded) return;

    const sectionId = location.hash.slice(1);

    if (!sectionId) return;

    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }, [location.hash, loaded]);

  const src = profil ?? {};
  const dok = src.dokumen ?? {};

  const profileData = {
    name: src.nama || user?.name || '',
    fullName: src.nama || user?.name || '',
    email: src.email || user?.email || '',
    phone: src.no_telp || user?.noTelp || '',
    jurusan: src.jurusan || user?.jurusan || '',
    nipNim: src.nim_nip || '',
    joinedDate: formatJoinDate(src.created_at),
    avatar: avatarImg,
    userCategory: user?.userCategory || 'eksternal', // 'civitas_pnj' | 'eksternal'
    userType: src.role || user?.roleLabel || '',
    identityNumber: dok.no_ktp || user?.noKtp || '',
    address: src.alamat || user?.alamat || '',
    npwpNumber: dok.no_npwp || user?.noNpwp || '',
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
          {loaded ? (
            <ProfileInfoForm profileData={profileData} />
          ) : (
            <p>Memuat data...</p>
          )}
        </div>

        {!isCivitas && (
          <div
            id="informasi-eksternal"
            className={`${styles.scrollTarget} ${styles.profileItem} ${isInView ? 'slide-down' : ''}`}
            style={{ animationDelay: '0.5s' }}
          >
            {loaded ? (
              <ProfileExternalInfoForm profileData={profileData} />
            ) : (
              <p>Memuat data...</p>
            )}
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