import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FaSave } from 'react-icons/fa';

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

        if (fetchedRoles.length > 0) {
          const defaultSource = fetchedRoles[0]?.id || '';
          setFormData((prev) => ({
            ...prev,
            sourceRoleId: defaultSource,
          }));
        }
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.roleName.trim()) {
      setError('Nama role wajib diisi.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        nama_role: formData.roleName.trim(),
        source_role_id:
          formData.accessBasis === 'copy' ? formData.sourceRoleId : null,
      };

      await createRoleApi(payload);
      navigate(ROUTES.ROLE_MANAGEMENT);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Gagal menambahkan role baru.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <p style={{ textAlign: 'center', padding: '2rem' }}>
          Memuat formulir tambah role...
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.container}>
      {error && <Alert type="error">{error}</Alert>}

      <div className={styles.topBar}>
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

      <div className={styles.twoColumnGrid}>
        <RoleInfoForm formData={formData} onFormChange={handleFormChange} />

        <RoleAccessBaseForm
          formData={formData}
          roleOptions={roles}
          permissionsMap={permissionsMatrix}
          onFormChange={handleFormChange}
        />
      </div>

      <RolePermissionSummaryCard
        summaryData={calculateSummary()}
        onConfigureAccess={() =>
          navigate(ROUTES.ROLE_MANAGEMENT, { state: { scrollToConfig: true } })
        }
      />
    </form>
  );
}
