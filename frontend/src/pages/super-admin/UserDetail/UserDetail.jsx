import { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import useInView from '@/hooks/useInView';
import UserDetailSkeleton from './UserDetailSkeleton';
import Button from '@/components/ui/Button/Button';
import Alert from '@/components/ui/Alert/Alert';
import UserHeaderCard from '@/features/user/components/UserHeaderCard/UserHeaderCard';
import UserPersonalInfoCard from '@/features/user/components/UserPersonalInfoCard/UserPersonalInfoCard';
import UserAccountInfoCard from '@/features/user/components/UserAccountInfoCard/UserAccountInfoCard';
import UserExternalInfoCard from '@/features/user/components/UserExternalInfoCard/UserExternalInfoCard';
import UserDocumentsCard from '@/features/user/components/UserDocumentsCard/UserDocumentsCard';
import UserActivityTable from '@/features/user/components/UserActivityTable/UserActivityTable';
import UserAccessRightsCard from '@/features/user/components/UserAccessRightsCard/UserAccessRightsCard';

import {
  getUserByIdApi,
  toggleUserStatusApi,
} from '@/features/user/services/userService';
import usePermissions from '@/features/auth/hooks/usePermissions';
import apiClient from '@/lib/apiClient';
import FilePreviewModal from '@/components/ui/FilePreviewModal/FilePreviewModal';
import { ROUTES } from '@/constants/routes.constants';
import avatarPlaceholder from '@/assets/images/avatar-placeholder.png';
import styles from './UserDetail.module.css';

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { hasPermission } = usePermissions();

  const canEdit = hasPermission('USER_EDIT', 'ubah');

  const { ref: sectionRef, isInView } = useInView();

  const getAnimationProps = (delay) => ({
    className: `${styles.animationItem} ${isInView ? 'slide-down' : ''}`,
    style: { animationDelay: `${delay}s` },
  });

  const [rawUser, setRawUser] = useState(null);
  const [permissions, setPermissions] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [preview, setPreview] = useState(null); // { jenis, nama }

  const fetchUser = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await getUserByIdApi(id);
      const data = res.data;
      setRawUser(data?.user || data);
      setPermissions(data?.permissions || {});
    } catch (err) {
      setError(err.response?.data?.message || 'Pengguna tidak ditemukan.');
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const handleToggleStatus = async () => {
    if (!rawUser) return;
    const currentStatus = String(rawUser.status).toLowerCase();
    const actionLabel =
      currentStatus === 'aktif' ? 'menonaktifkan' : 'mengaktifkan';

    if (
      !window.confirm(`Apakah Anda yakin ingin ${actionLabel} pengguna ini?`)
    ) {
      return;
    }

    try {
      const res = await toggleUserStatusApi(rawUser.id_user);
      setSuccessMsg(res.message || 'Status pengguna berhasil diperbarui.');
      fetchUser();
    } catch (err) {
      setError(
        err.response?.data?.message || 'Gagal mengubah status pengguna.'
      );
    }
  };

  // Format data API ke struktur yang dibutuhkan komponen detail
  const formattedUser = useMemo(() => {
    if (!rawUser) return null;

    const isActive = String(rawUser.status || '').toLowerCase() === 'aktif';
    const roleName = rawUser.role?.nama_role || 'Customer';
    const moduleNames = Object.keys(permissions || {});

    const docs = [];
    if (rawUser.no_ktp) {
      docs.push({
        id: 1,
        name: 'Dokumen KTP',
        docNumber: rawUser.no_ktp,
        fileAvailable: Boolean(rawUser.file_ktp),
        status: 'Tercatat',
        onView: () => setPreview({ jenis: 'ktp', nama: 'Dokumen KTP' }),
      });
    }
    if (rawUser.no_npwp) {
      docs.push({
        id: 2,
        name: 'Dokumen NPWP',
        docNumber: rawUser.no_npwp,
        fileAvailable: Boolean(rawUser.file_npwp),
        status: 'Tercatat',
        onView: () => setPreview({ jenis: 'npwp', nama: 'Dokumen NPWP' }),
      });
    }

    const formatDate = (dateStr) => {
      if (!dateStr) return '-';
      return new Date(dateStr).toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    };

    return {
      id: rawUser.id_user,
      id_user: rawUser.id_user,
      name: rawUser.nama_user,
      email: rawUser.email,
      phone: rawUser.no_telp || '-',
      nipNim: rawUser.no_ktp || rawUser.jurusan || '-',
      avatar: avatarPlaceholder,
      role: roleName,
      roleVariant: 'cyan',
      roleDescription: `Izin Akses: ${roleName}`,
      status: isActive ? 'active' : 'inactive',
      createdAt: formatDate(rawUser.created_at),
      updatedAt: formatDate(rawUser.updated_at),
      activationMethod: 'Sistem',
      lastLogin: '-',
      ipAddress: '-',
      accessModules: moduleNames.length > 0 ? moduleNames : [roleName],
      userCategory: roleName === 'Customer' ? 'external' : 'civitas',
      externalInfo: {
        userType: 'Individual',
        idCardNumber: rawUser.no_ktp || '-',
        address: rawUser.alamat || '-',
        npwpNumber: rawUser.no_npwp || '-',
        updatedAt: formatDate(rawUser.updated_at),
      },
      documents: docs,
      documentsUpdatedAt: formatDate(rawUser.updated_at),
      activityHistory: [],
    };
  }, [rawUser, permissions]);

  if (isLoading) {
    return <UserDetailSkeleton />;
  }

  if (error && !rawUser) {
    return (
      <div className={styles.container}>
        <Alert type="error">{error}</Alert>
        <div style={{ marginTop: '1rem' }}>
          <Button onClick={() => navigate(ROUTES.USER_MANAGEMENT)}>
            Kembali ke Manajemen Pengguna
          </Button>
        </div>
      </div>
    );
  }

  if (!formattedUser) return null;

  const isExternal = formattedUser.userCategory === 'external';

  return (
    <div ref={sectionRef} className={styles.container}>
      {error && <Alert type="error">{error}</Alert>}
      {successMsg && <Alert type="success">{successMsg}</Alert>}

      <FilePreviewModal
        open={Boolean(preview)}
        nama={preview?.nama}
        fetchFile={() =>
          apiClient
            .get(`/admin/users/${rawUser.id_user}/dokumen/${preview.jenis}`, { responseType: 'blob' })
            .then((res) => res.data)
        }
        /* onDownload dinonaktifkan: Super Admin hanya melihat */   
        onClose={() => setPreview(null)}
      />

      {/* HEADER */}
      <div {...getAnimationProps(0)}>
        <UserHeaderCard
          user={formattedUser}
          onBack={() => navigate(ROUTES.USER_MANAGEMENT)}
          onToggleStatus={handleToggleStatus}
          canEdit={canEdit}
        />
      </div>

      {/* INFORMASI PERSONAL & AKUN */}
      <div className={styles.twoColumnGrid}>
        <div {...getAnimationProps(0.2)}>
          <UserPersonalInfoCard user={formattedUser} />
        </div>

        <div {...getAnimationProps(0.4)}>
          <UserAccountInfoCard user={formattedUser} />
        </div>
      </div>

      {isExternal ? (
        <div className={styles.twoColumnGrid}>
          <div className={styles.leftColumn}>
            {/* INFORMASI EKSTERNAL */}
            <div {...getAnimationProps(0.6)}>
              <UserExternalInfoCard externalInfo={formattedUser.externalInfo} />
            </div>

            {/* DOKUMEN */}
            <div {...getAnimationProps(0.8)}>
              <UserDocumentsCard
                documents={formattedUser.documents}
                updatedAt={formattedUser.documentsUpdatedAt}
              />
            </div>

            {/* RIWAYAT AKTIVITAS */}
            <div {...getAnimationProps(1.0)}>
              <UserActivityTable activities={formattedUser.activityHistory} />
            </div>
          </div>

          <div className={styles.rightColumn}>
            {/* HAK AKSES */}
            <div {...getAnimationProps(0.8)}>
              <UserAccessRightsCard modules={formattedUser.accessModules} />
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.bottomGrid}>
          {/* RIWAYAT AKTIVITAS */}
          <div {...getAnimationProps(0.6)}>
            <UserActivityTable activities={formattedUser.activityHistory} />
          </div>

          {/* HAK AKSES */}
          <div {...getAnimationProps(0.6)}>
            <UserAccessRightsCard modules={formattedUser.accessModules} />
          </div>
        </div>
      )}
    </div>
  );
}
