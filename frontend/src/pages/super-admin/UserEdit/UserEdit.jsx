import { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';

import useInView from '@/hooks/useInView';
import UserEditSkeleton from './UserEditSkeleton';
import Button from '@/components/ui/Button/Button';
import Alert from '@/components/ui/Alert/Alert';
import UserHeaderCard from '@/features/user/components/UserHeaderCard/UserHeaderCard';
import UserPersonalInfoForm from '@/features/user/components/UserPersonalInfoForm/UserPersonalInfoForm';
import UserAccountInfoForm from '@/features/user/components/UserAccountInfoForm/UserAccountInfoForm';
import {
  getUserByIdApi,
  updateUserApi,
  getRolesApi,
} from '@/features/user/services/userService';
import { ROUTES } from '@/constants/routes.constants';
import avatarPlaceholder from '@/assets/images/avatar-placeholder.png';
import styles from './UserEdit.module.css';

export default function UserEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const passwordSectionRef = useRef(null);
  const { ref: sectionRef, isInView } = useInView();

  const [roleOptions, setRoleOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const [formData, setFormData] = useState({
    id_user: '',
    nama_user: '',
    email: '',
    no_telp: '',
    alamat: '',
    no_ktp: '',
    no_npwp: '',
    id_role: '',
    password: '',
    confirmPassword: '',
    isActive: true,
  });

  useEffect(() => {
    if (!isLoading && location.hash === '#reset-password') {
      passwordSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [isLoading, location.hash]);

  // Ambil role options dan data detail user
  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    Promise.all([getRolesApi(), getUserByIdApi(id)])
      .then(([rolesRes, userRes]) => {
        if (!isMounted) return;

        const roles = (rolesRes.data || []).map((r) => ({
          value: String(r.id_role),
          label: r.nama_role,
        }));
        setRoleOptions(roles);

        const userData = userRes.data?.user || userRes.data;
        if (userData) {
          setFormData({
            id_user: userData.id_user,
            nama_user: userData.nama_user || '',
            email: userData.email || '',
            no_telp: userData.no_telp || '',
            alamat: userData.alamat || '',
            no_ktp: userData.no_ktp || '',
            no_npwp: userData.no_npwp || '',
            id_role: String(userData.id_role || ''),
            password: '',
            confirmPassword: '',
            isActive: String(userData.status).toLowerCase() === 'aktif',
          });
        }
      })
      .catch((err) => {
        if (!isMounted) return;
        setServerError(
          err.response?.data?.message ||
            'Gagal memuat data pengguna untuk diedit.'
        );
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  // Data ringkas untuk UserHeaderCard
  const headerUserData = useMemo(() => {
    const selectedRole = roleOptions.find((r) => r.value === formData.id_role);
    const roleName = selectedRole?.label || 'Pengguna';

    return {
      id: formData.id_user,
      name: formData.nama_user || 'Pengguna',
      avatar: avatarPlaceholder,
      status: formData.isActive ? 'active' : 'inactive',
      role: roleName,
      roleVariant: 'cyan',
      userCategory: roleName === 'Customer' ? 'external' : 'civitas',
    };
  }, [formData, roleOptions]);

  const handleFormChange = (key, value) => {
    setFormData((prev) => {
      const updated = { ...prev, [key]: value };

      if (key === 'confirmPassword' || key === 'password') {
        if (
          updated.confirmPassword &&
          updated.confirmPassword !== updated.password
        ) {
          setFieldErrors((prevErr) => ({
            ...prevErr,
            confirmPassword: 'Password dan konfirmasi password tidak cocok.',
          }));
        } else {
          setFieldErrors((prevErr) => {
            const copy = { ...prevErr };
            delete copy.confirmPassword;
            return copy;
          });
        }
      }

      return updated;
    });

    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const errs = {};
    if (!formData.nama_user?.trim())
      errs.nama_user = 'Nama lengkap wajib diisi.';
    if (!formData.email?.trim()) errs.email = 'Alamat email wajib diisi.';
    if (!formData.id_role) errs.id_role = 'Role wajib dipilih.';

    if (formData.password) {
      if (formData.password.length < 6) {
        errs.password = 'Password baru minimal 6 karakter.';
      }
      if (formData.password !== formData.confirmPassword) {
        errs.confirmPassword = 'Password dan konfirmasi password tidak cocok.';
      }
    }

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        nama_user: formData.nama_user.trim(),
        email: formData.email.trim(),
        id_role: Number(formData.id_role),
        no_telp: formData.no_telp?.trim() || null,
        alamat: formData.alamat?.trim() || null,
        no_ktp: formData.no_ktp?.trim() || null,
        no_npwp: formData.no_npwp?.trim() || null,
        status: formData.isActive ? 'aktif' : 'nonaktif',
      };

      if (formData.password) {
        payload.password = formData.password;
      }

      await updateUserApi(id, payload);
      navigate(ROUTES.USER_MANAGEMENT);
    } catch (err) {
      if (err.response?.status === 422 && err.response?.data?.errors) {
        const laravelErrors = err.response.data.errors;
        const mapped = {};
        Object.keys(laravelErrors).forEach((field) => {
          mapped[field] = Array.isArray(laravelErrors[field])
            ? laravelErrors[field][0]
            : laravelErrors[field];
        });
        setFieldErrors(mapped);
        setServerError(err.response.data.message || 'Validasi formulir gagal.');
      } else {
        setServerError(
          err.response?.data?.message || 'Gagal memperbarui data pengguna.'
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <UserEditSkeleton />;
  }

  return (
    <form ref={sectionRef} onSubmit={handleSubmit} className={styles.container}>
      {serverError && <Alert type="error">{serverError}</Alert>}

      <div
        className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: '0s' }}
      >
        <UserHeaderCard
          user={headerUserData}
          variant="edit"
          onBack={() => navigate(-1)}
          passwordSectionRef={passwordSectionRef}
        />
      </div>

      <div
        className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: '0.2s' }}
      >
        <UserPersonalInfoForm
          formData={formData}
          errors={fieldErrors}
          onFormChange={handleFormChange}
          isInView={isInView}
          animationDelay={0.2}
          variant="edit"
          isEdit
        />
      </div>

      <div
        className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: '1s' }}
      >
        <UserAccountInfoForm
          formData={formData}
          errors={fieldErrors}
          roleOptions={roleOptions}
          onFormChange={handleFormChange}
          isInView={isInView}
          animationDelay={1}
          variant="edit"
          isEdit
          passwordSectionRef={passwordSectionRef}
        />
      </div>

      <div
        className={`${styles.actionCard} ${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: '2.4s' }}
      >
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
          <Save size={16} />
          {isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan'}
        </Button>
      </div>
    </form>
  );
}
