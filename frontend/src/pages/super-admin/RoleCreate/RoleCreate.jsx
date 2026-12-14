import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FaSave } from 'react-icons/fa';

import useInView from '@/hooks/useInView';
import RoleCreateSkeleton from './RoleCreateSkeleton';
import Button from '@/components/ui/Button/Button';
import Alert from '@/components/ui/Alert/Alert';
import RoleInfoForm from '@/features/role/components/RoleInfoForm/RoleInfoForm';
import RoleAccessBaseForm from '@/features/role/components/RoleAccessBaseForm/RoleAccessBaseForm';
import RolePermissionSummaryCard from '@/features/role/components/RolePermissionSummaryCard/RolePermissionSummaryCard';

import { ROUTES } from '@/constants/routes.constants';
import {
  getRolesPermissionsApi,
  createRoleApi,
} from '@/features/role/services/roleService';

import styles from './RoleCreate.module.css';

export default function RoleCreate() {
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
    roleCode: 'ROLE-NEW',
    description: '',
    isActive: true,
    accessBasis: 'copy',
    sourceRoleId: '',
  });

  useEffect(() => {
    getRolesPermissionsApi()
      .then((res) => {
        const payload = res.data || {};
        const fetchedRoles = payload.roles || [];
        setRoles(fetchedRoles);
        setModules(payload.modules || []);
        setPermissionsMatrix(payload.permissions || {});

        const customerRole = fetchedRoles.find(
          (role) => role.roleName?.toLowerCase() === 'customer'
        );

        setFormData((prev) => ({
          ...prev,
          sourceRoleId: customerRole ? String(customerRole.id) : '',
        }));
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Gagal memuat template role.');
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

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
      const payload = {
        nama_role: formData.roleName.trim(),
        deskripsi: formData.description?.trim() || null,
        source_role_id:
          formData.accessBasis === 'copy' ? formData.sourceRoleId : null,
      };

      await createRoleApi(payload);
      navigate(
        ROUTES.ROLE_MANAGEMENT,
        goToAccess ? { state: { scrollToAccess: true } } : undefined
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menambahkan role baru.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <RoleCreateSkeleton />;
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

          <Button type="submit" variant="blue" disabled={isSubmitting}>
            <FaSave size={16} />
            {isSubmitting ? 'Menyimpan...' : 'Simpan Role'}
          </Button>
        </div>
      </div>

      {/* Informasi Role dan Hak Akses Awal */}
      <div className={styles.twoColumnGrid}>
        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.15s' }}
        >
          <RoleInfoForm formData={formData} onFormChange={handleFormChange} />
        </div>

        <div
          className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.3s' }}
        >
          <RoleAccessBaseForm
            formData={formData}
            roleOptions={roles}
            permissionsMap={permissionsMatrix}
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
