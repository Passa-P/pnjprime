import { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, SquarePen } from 'lucide-react';
import { FaCamera } from 'react-icons/fa6';

import { ROUTES } from '@/constants/routes.constants';
import apiClient from '@/lib/apiClient';
import useAuth from '@/features/auth/hooks/useAuth';
import Badge from '@/components/ui/Badge/Badge';
import styles from './ProfileHero.module.css';

export default function ProfileHero({ profileData, variant = 'view' }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [previewAvatar, setPreviewAvatar] = useState(null);
  const { refreshUser } = useAuth();
  const [uploading, setUploading] = useState(false);

  const isCivitas = profileData.userCategory === 'civitas_pnj';
  const isEdit = variant === 'edit';

  useEffect(() => {
    return () => {
      if (previewAvatar) {
        URL.revokeObjectURL(previewAvatar);
      }
    };
  }, [previewAvatar]);

  const handleEditProfile = () => {
    navigate(ROUTES.PROFILE_EDIT);
  };

  const handleChangePassword = () => {
    navigate(`${ROUTES.PROFILE_EDIT}#ubah-password`);
  };

  const handleAvatarChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      alert('Foto harus berformat JPG atau PNG.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran foto maksimal 2 MB.');
      return;
    }

    setPreviewAvatar(URL.createObjectURL(file));
    setUploading(true);

    try {
      const fd = new FormData();
      fd.append('avatar', file);
      await apiClient.post('/auth/avatar', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      refreshUser?.().catch(() => {});
    } catch (err) {
      setPreviewAvatar(null);
      alert(
        err.response?.data?.message ||
          'Foto gagal diunggah. Silakan coba lagi.'
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={styles.profileHeaderCard}>
      <div className={styles.avatarWrapper}>
        <img
          src={previewAvatar || profileData.avatar}
          alt={profileData.fullName}
          className={styles.avatarImg}
        />

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg"
          hidden
          onChange={handleAvatarChange}
        />

        <button
          type="button"
          disabled={uploading}
          className={styles.uploadAvatarBtn}
          title="Ubah Foto Profil"
          onClick={() => fileInputRef.current?.click()}
        >
          <FaCamera size={14} />
        </button>
      </div>

      <div className={styles.profileMainInfo}>
        <div className={styles.nameSection}>
          <h2 className={styles.displayName}>{profileData.fullName}</h2>
          <p className={styles.displayEmail}>{profileData.email}</p>
          <Badge variant="secondary" badgeWrapperStyle={styles.badgeWrapper} className={styles.badge}>
            {isCivitas ? 'Civitas PNJ' : 'Eksternal User'}
          </Badge>
        </div>

        {!isEdit && (
          <div className={styles.actionButtonGroup}>
            <button
              type="button"
              className={`${styles.btnActionOutline} ${styles.btnChangePassword}`}
              onClick={handleChangePassword}
            >
              <Lock size={16} />
              <span>Ubah Password</span>
            </button>

            <button
              type="button"
              className={styles.btnActionOutline}
              onClick={handleEditProfile}
            >
              <SquarePen size={16} />
              <span>Ubah Profile</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
