import { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, SquarePen } from 'lucide-react';
import { FaCamera } from 'react-icons/fa6';

import { ROUTES } from '@/constants/routes.constants';
import Badge from '@/components/ui/Badge/Badge';
import styles from './ProfileHero.module.css';

export default function ProfileHero({ profileData, variant = 'view' }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [previewAvatar, setPreviewAvatar] = useState(null);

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

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('File harus berupa gambar.');
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    setPreviewAvatar(imageUrl);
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
          accept="image/*"
          hidden
          onChange={handleAvatarChange}
        />

        <button
          type="button"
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
