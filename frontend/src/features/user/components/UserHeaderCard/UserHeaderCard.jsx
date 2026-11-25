import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants';
import { ArrowLeft, KeyRound, SquarePen, UserX, UserCheck } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import Badge from '@/components/ui/Badge/Badge';
import styles from './UserHeaderCard.module.css';

export default function UserHeaderCard({
  user,
  onBack,
  onToggleStatus,
  canEdit = true,
  variant = 'default',
  passwordSectionRef,
}) {
  const navigate = useNavigate();
  const isEdit = variant === 'edit';

  return (
    <div className={styles.card}>
      <div className={styles.userInfoGroup}>
        <img src={user.avatar} alt={user.name} className={styles.avatar} />
        <div className={styles.userMeta}>
          <div className={styles.nameRow}>
            <h2 className={styles.name}>{user.name}</h2>
            <span
              className={
                user.status === 'active'
                  ? styles.statusActivePill
                  : styles.statusInactivePill
              }
            >
              ● {user.status === 'active' ? 'AKTIF' : 'NONAKTIF'}
            </span>
          </div>
          <span className={styles.userId}>ID: {user.id}</span>
          <div className={styles.badgeWrapper}>
            <Badge variant={user.roleVariant || 'cyan'}>
              {user.role?.toUpperCase()}
            </Badge>
            <Badge variant="secondary" className={styles.badge}>
              {user.userCategory === 'civitas'
                ? 'Civitas PNJ'
                : 'External User'}
            </Badge>
          </div>
        </div>
      </div>

      <div className={styles.actionGroup}>
        <Button variant="outlineYellowDarkText" onClick={onBack}>
          <ArrowLeft size={16} />
          Kembali
        </Button>
        <Button
          variant="outlineBlue"
          onClick={() => {
            if (isEdit) {
              passwordSectionRef?.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
              });
            } else {
              navigate(
                `${ROUTES.USER_EDIT.replace(':id', user.id)}#reset-password`
              );
            }
          }}
        >
          <KeyRound size={16} />
          Reset Password
        </Button>
        {!isEdit && canEdit && (
          <Button
            variant="blue"
            onClick={() => navigate(ROUTES.USER_EDIT.replace(':id', user.id))}
          >
            <SquarePen size={16} />
            Edit Pengguna
          </Button>
        )}
        {canEdit && (
          <Button
            variant={user.status === 'active' ? 'outlineRed' : 'outlineGreen'}
            onClick={() => onToggleStatus?.(user)}
          >
            {user.status === 'active' ? (
              <>
                <UserX size={16} /> Nonaktifkan Akun
              </>
            ) : (
              <>
                <UserCheck size={16} /> Aktifkan Akun
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
