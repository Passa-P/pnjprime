import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';

import Button from '@/components/ui/Button/Button';
import Alert from '@/components/ui/Alert/Alert';
import UserPersonalInfoForm from '@/features/user/components/UserPersonalInfoForm/UserPersonalInfoForm';
import UserAccountInfoForm from '@/features/user/components/UserAccountInfoForm/UserAccountInfoForm';
import { createUserApi, getRolesApi } from '@/features/user/services/userService';
import { ROUTES } from '@/constants/routes.constants';
import styles from './UserCreate.module.css';

export default function UserCreate() {
  const navigate = useNavigate();

  const [roleOptions, setRoleOptions] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const [formData, setFormData] = useState({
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

  // Ambil data master role untuk pilihan dropdown
  useEffect(() => {
    getRolesApi()
      .then((res) => {
        const options = (res.data || []).map((r) => ({
          value: String(r.id_role),
          label: r.nama_role,
        }));
        setRoleOptions(options);
      })
      .catch(() => {
        setServerError('Gagal memuat daftar role.');
      });
  }, []);

  const handleFormChange = (key, value) => {
    setFormData((prev) => {
      const updated = { ...prev, [key]: value };

      // Validasi kecocokan konfirmasi password secara realtime
      if (key === 'confirmPassword' || key === 'password') {
        if (updated.confirmPassword && updated.confirmPassword !== updated.password) {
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

    // Clear error field yang diedit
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

    // Validasi lokal sebelum request
    const errs = {};
    if (!formData.nama_user?.trim()) errs.nama_user = 'Nama lengkap wajib diisi.';
    if (!formData.email?.trim()) errs.email = 'Alamat email wajib diisi.';
    if (!formData.id_role) errs.id_role = 'Role pengguna wajib dipilih.';
    if (!formData.password) errs.password = 'Password wajib diisi.';
    if (formData.password && formData.password.length < 6) {
      errs.password = 'Password minimal 6 karakter.';
    }
    if (formData.password !== formData.confirmPassword) {
      errs.confirmPassword = 'Password dan konfirmasi password tidak cocok.';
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
        password: formData.password,
        id_role: Number(formData.id_role),
        no_telp: formData.no_telp?.trim() || null,
        alamat: formData.alamat?.trim() || null,
        no_ktp: formData.no_ktp?.trim() || null,
        no_npwp: formData.no_npwp?.trim() || null,
        status: formData.isActive ? 'aktif' : 'nonaktif',
      };

      await createUserApi(payload);
      navigate(ROUTES.USER_MANAGEMENT);
    } catch (err) {
      if (err.response?.status === 422 && err.response?.data?.errors) {
        // Format validasi Laravel: { email: ['Email sudah terdaftar'], ... }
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
          err.response?.data?.message || 'Gagal menambahkan pengguna baru.'
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.container}>
      {serverError && <Alert type="error">{serverError}</Alert>}

      <UserPersonalInfoForm
        formData={formData}
        errors={fieldErrors}
        onFormChange={handleFormChange}
      />

      <UserAccountInfoForm
        formData={formData}
        errors={fieldErrors}
        roleOptions={roleOptions}
        onFormChange={handleFormChange}
      />

      <div className={styles.actionCard}>
        <Button
          type="button"
          variant="outlineYellowDarkText"
          onClick={() => navigate(ROUTES.USER_MANAGEMENT)}
          disabled={isSubmitting}
        >
          <ArrowLeft size={16} />
          Batal
        </Button>

        <Button type="submit" variant="blue" disabled={isSubmitting}>
          <Save size={16} />
          {isSubmitting ? 'Menyimpan...' : 'Simpan Pengguna'}
        </Button>
      </div>
    </form>
  );
}
