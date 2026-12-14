import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FaSave } from 'react-icons/fa';

import useInView from '@/hooks/useInView';
import RoleEditSkeleton from './RoleEditSkeleton';
import Button from '@/components/ui/Button/Button';
import Alert from '@/components/ui/Alert/Alert';
import RoleInfoForm from '@/features/role/components/RoleInfoForm/RoleInfoForm';
import RoleAccessBaseForm from '@/features/role/components/RoleAccessBaseForm/RoleAccessBaseForm';
import RolePermissionSummaryCard from '@/features/role/components/RolePermissionSummaryCard/RolePermissionSummaryCard';

import { ROUTES } from '@/constants/routes.constants';
import {
  getRolesPermissionsApi,
  updateRoleApi,
} from '@/features/role/services/roleService';

import styles from './RoleEdit.module.css';

export default function RoleEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { ref, isInView } = useInView();

  const [roles, setRoles] = useState([]);
  const [modules, setModules] = useState([]);
  const [permissionsMatrix, setPermissionsMatrix] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    roleName: '',
    roleCode: '',
    description: '',
    isActive: true,
    accessBasis: 'copy',
    sourceRoleId: id,
  });

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    getRolesPermissionsApi()
      .then((res) => {
        if (!isMounted) return;
        const payload = res.data || {};
        const fetchedRoles = payload.roles || [];
        setRoles(fetchedRoles);
        setModules(payload.modules || []);
        setPermissionsMatrix(payload.permissions || {});

        const existing = fetchedRoles.find((r) => String(r.id) === String(id));
        if (existing) {
          setFormData({
            roleName: existing.roleName || existing.nama_role || '',
            roleCode: existing.roleCode || `ROLE-${id}`,
            description: existing.description || '',
            isActive: existing.status === 'active',
            accessBasis: 'copy',
            sourceRoleId: String(id),
          });
        }
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err.response?.data?.message || 'Gagal memuat data role.');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleFormChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const calculateSummary = () => {
    const isCopy = formData.accessBasis === 'copy';
    const activePermissions = isCopy
      ? permissionsMatrix[formData.sourceRoleId] || []
      : [];

    return modules.map((module) => {
      const totalCount = module.features.length;
      const selectedCount = isCopy
        ? module.features.filter((f) => activePermissions.includes(f.id)).length
        : 0;

      return {
        category: module.category,
        totalCount,
        selectedCount,
      };
    });
  };

  const handleSubmit = async (e, goToAccess = false) => {
    e?.preventDefault();
    setError('');

    if (!formData.roleName.trim()) {
      setError('Nama role wajib diisi.');
      return;
    }

    setIsSubmitting(true);
    try {
      await updateRoleApi(id, {
        nama_role: formData.roleName.trim(),
        deskripsi: formData.description?.trim() || null,
      });
      navigate(
        ROUTES.ROLE_MANAGEMENT,
        goToAccess ? { state: { scrollToAccess: true } } : undefined
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal memperbarui role.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <RoleEditSkeleton />;
  }

  return (
    <form ref={ref} onSubmit={handleSubmit} className={styles.container}>
      {error && <Alert type="error">{error}</Alert>}

      {/* Button */}
      <div
        className={`${styles.topBar} ${styles.animationItem} ${
          isInView ? 'slide-down' : ''
        }`}
        style={{ animationDelay: '0s' }}
      >
        <div className={styles.actionGroup}>
          <Button
            type="button"
            variant="outlineYellowDarkText"
            onClick={() => navigate(-1)}
            disabled={isSubmitting}
          >
            <ArrowLeft size={16} />
            Batal
          </Button>

          <Button type="submit" variant="purple" disabled={isSubmitting}>
            <FaSave size={16} />
            {isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan'}
          </Button>
        </div>
      </div>

      {/* Informasi Role dan Hak Akses Awal */}
      <div className={styles.twoColumnGrid}>
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.15s' }}
        >
          <RoleInfoForm
            formData={formData}
            variant="edit"
            onFormChange={handleFormChange}
          />
        </div>

        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.3s' }}
        >
          <RoleAccessBaseForm
            formData={formData}
            roleOptions={roles}
            permissionsMap={permissionsMatrix}
            variant="edit"
            onFormChange={handleFormChange}
          />
        </div>
      </div>

      {/* Ringkasan Permission */}
      <div
        className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: '0.45s' }}
      >
        <RolePermissionSummaryCard
          summaryData={calculateSummary()}
          onConfigureAccess={() => handleSubmit(null, true)}
        />
      </div>
    </form>
  );
}
