import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';

import { ROUTES } from '@/constants/routes.constants';
import useInView from '@/hooks/useInView';

import Button from '@/components/ui/Button/Button';
import Alert from '@/components/ui/Alert/Alert';
import UserPersonalInfoForm from '@/features/user/components/UserPersonalInfoForm/UserPersonalInfoForm';
import UserAccountInfoForm from '@/features/user/components/UserAccountInfoForm/UserAccountInfoForm';

import {
  createUserApi,
  getRolesApi,
} from '@/features/user/services/userService';

import {
  validateRequired,
  validateKtpNumber,
  validateNpwpNumber,
  validatePassword,
  validatePasswordConfirmation,
} from '@/utils/validators';

import styles from './UserCreate.module.css';

export default function UserCreate() {
  const navigate = useNavigate();
  const alertRef = useRef(null);
  const { ref: sectionRef, isInView } = useInView();

  const [roleOptions, setRoleOptions] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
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

  useEffect(() => {
    if (serverError || successMessage) {
      alertRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [serverError, successMessage]);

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
    const updatedFormData = { ...formData, [key]: value };

    setFormData(updatedFormData);

    setFieldErrors((prev) => {
      const updatedErrors = { ...prev };

      // Clear error field yang diedit
      delete updatedErrors[key];

      if (key === 'password') {
        const passwordError = validatePassword(value);

        if (passwordError) {
          updatedErrors.password = passwordError;
        }

        if (updatedFormData.confirmPassword) {
          const confirmationError = validatePasswordConfirmation(
            updatedFormData.confirmPassword,
            value
          );

          if (confirmationError) {
            updatedErrors.confirmPassword = confirmationError;
          } else {
            delete updatedErrors.confirmPassword;
          }
        }
      }

      if (key === 'confirmPassword') {
        const confirmationError = validatePasswordConfirmation(
          value,
          updatedFormData.password
        );

        if (confirmationError) {
          updatedErrors.confirmPassword = confirmationError;
        }
      }

      return updatedErrors;
    });
  };

  const handleFieldBlur = (field) => {
    const validators = {
      no_ktp: validateKtpNumber,
      no_npwp: validateNpwpNumber,
    };

    const error = validators[field]?.(formData[field]);

    setFieldErrors((prev) => {
      const copy = { ...prev };

      if (error) {
        copy[field] = error;
      } else {
        delete copy[field];
      }

      return copy;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setSuccessMessage('');

    // Validasi lokal sebelum request
    const errs = {};

    const namaError = validateRequired(formData.nama_user, 'Nama lengkap');
    if (namaError) errs.nama_user = namaError;

    const ktpError = validateKtpNumber(formData.no_ktp);
    if (ktpError) errs.no_ktp = ktpError;

    const npwpError = validateNpwpNumber(formData.no_npwp);
    if (npwpError) errs.no_npwp = npwpError;

    // Validasi email, role, dan password tetap dipertahankan.
    if (!formData.email?.trim()) {
      errs.email = 'Alamat email wajib diisi.';
    }

    if (!formData.id_role) {
      errs.id_role = 'Role pengguna wajib dipilih.';
    }

    const passwordError = validatePassword(formData.password);
    if (passwordError) errs.password = passwordError;

    const confirmationError = validatePasswordConfirmation(
      formData.confirmPassword,
      formData.password
    );
    if (confirmationError) errs.confirmPassword = confirmationError;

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
      setSuccessMessage('Pengguna berhasil ditambahkan.');

      setTimeout(() => {
        navigate(ROUTES.USER_MANAGEMENT);
      }, 1500);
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
    <form
      ref={sectionRef}
      onSubmit={handleSubmit}
      className={styles.container}
      noValidate
    >
      <div
        className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: '0s' }}
      >
        <UserPersonalInfoForm
          formData={formData}
          errors={fieldErrors}
          onFormChange={handleFormChange}
          onBlur={handleFieldBlur}
          isInView={isInView}
          animationDelay={0}
        />
      </div>

      <div
        className={`${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: '0.8s' }}
      >
        <UserAccountInfoForm
          formData={formData}
          errors={fieldErrors}
          roleOptions={roleOptions}
          onFormChange={handleFormChange}
          isInView={isInView}
          animationDelay={0.8}
        />
      </div>

      {(serverError || successMessage) && (
        <div ref={alertRef}>
          {serverError && <Alert type="error">{serverError}</Alert>}
          {successMessage && <Alert type="success">{successMessage}</Alert>}
        </div>
      )}

      <div
        className={`${styles.actionCard} ${styles.animationItem} ${isInView ? 'slide-down' : ''}`}
        style={{ animationDelay: '1.4s' }}
      >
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
