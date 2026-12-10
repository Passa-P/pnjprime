import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ROUTES } from '@/constants/routes.constants';
import apiClient from '@/lib/apiClient';

import AccountTypeCard from '@/features/auth/components/AccountTypeCard/AccountTypeCard';
import ExternalRegisterForm from '@/features/auth/components/ExternalRegisterForm/ExternalRegisterForm';

import styles from './RegisterExternal.module.css';

export default function RegisterExternal() {
  const navigate = useNavigate();
  const [accountType, setAccountType] = useState('perorangan');

  const MAX_FILE = 2 * 1024 * 1024; // batas backend dokumen: 2 MB

  const handleRegister = async (v) => {
    // Cek ukuran file dulu, supaya akun tidak terbuat lalu upload gagal
    const files = [v.ktpFile, v.npwpFile, v.ktmFile].filter(Boolean);
    if (files.some((f) => f.size > MAX_FILE)) {
      return {
        success: false,
        message: 'Ukuran setiap file maksimal 2 MB. Kecilkan foto lalu coba lagi.',
      };
    }

    const body = {
      nama_user: v.fullName.trim(),
      email: v.email.trim(),
      password: v.password,
      password_confirmation: v.confirmPassword,
      no_telp: v.phone,
      no_npwp: v.npwpNumber,
    };

    if (accountType === 'perorangan') {
      body.alamat = v.address;
      body.no_ktp = v.ktpNumber;
    } else if (accountType === 'industri') {
      body.alamat = v.companyDescription;
    } else if (accountType === 'institusi') {
      body.nim_nip = v.institutionIdNumber;
    }

    if (accountType === 'industri') {
      delete body.no_npwp; // industri memakai no_npwp_perusahaan
    }

    Object.keys(body).forEach((k) => {
      if (body[k] === '' || body[k] == null) delete body[k];
    });

    let token;
    try {
      const res = await apiClient.post('/auth/register', body);
      token = res.data?.data?.token;
    } catch (err) {
      const errs = err.response?.data?.errors;
      return {
        success: false,
        message: errs
          ? Object.values(errs).flat().join(' ')
          : err.response?.data?.message || 'Pendaftaran gagal.',
      };
    }

    // Akun sudah terbuat. Unggah dokumen; kalau gagal, akun tetap ada.
    let uploadOk = true;
    try {
      const doc = new FormData();
      doc.append('tipe_pemesan', accountType === 'industri' ? 'company' : 'individual');

      if (accountType === 'perorangan' && v.ktpFile) doc.append('file_ktp', v.ktpFile);
      if (accountType === 'industri') {
        if (v.npwpFile) doc.append('file_npwp_perusahaan', v.npwpFile);
        if (v.npwpNumber)
          doc.append('no_npwp_perusahaan', v.npwpNumber.replace(/\D/g, ''));
      } else if (v.npwpFile) {
        doc.append('file_npwp', v.npwpFile);
      }

      if (accountType === 'institusi' && v.ktmFile) {
        doc.append('file_ktm', v.ktmFile);
      }

      const up = await apiClient.post('/pemesan/dokumen', doc, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      if (up.data?.kolom_tidak_ada?.length) uploadOk = false;
    } catch {
      uploadOk = false;
    }

    if (!uploadOk) {
      alert(
        'Akun berhasil dibuat, tetapi dokumen belum tersimpan. Silakan login dan unggah ulang dari halaman profil.'
      );
    }

    navigate(ROUTES.LOGIN, { replace: true });
    return { success: true };
  };

  return (
    <div className={`container ${styles.pageWrapper}`}>
      {/* Top Header */}
      <div className={styles.headerSection}>
        <button
          type="button"
          className={`${styles.backBtn} ${styles.animateItem} slide-down`}
          style={{ animationDelay: '0.3s' }}
          onClick={() => navigate(ROUTES.REGISTER)}
        >
          <ArrowLeft size={16} />
          Kembali ke pilih cara pendaftaran
        </button>

        <p
          className={`darkYellow ${styles.categoryTag} ${styles.animateItem} slide-down`}
          style={{ animationDelay: '0.3s' }}
        >
          Pendaftaran pengguna eksternal
        </p>

        <h1
          className={`${styles.animateItem} slide-down`}
          style={{ animationDelay: '0.6s' }}
        >
          Buat akun
        </h1>

        <p
          className={`${styles.description} ${styles.animateItem} slide-down`}
          style={{ animationDelay: '0.6s' }}
        >
          Lengkapi data sesuai profil Anda. Pastikan informasi dan dokumen yang
          diunggah valid agar proses verifikasi berjalan lancar.
        </p>
      </div>

      {/* Grid 2 Column */}
      <div className={styles.contentGrid}>
        <div
          className={`${styles.animateItem} slide-down`}
          style={{ animationDelay: '0.9s' }}
        >
          <AccountTypeCard
            selectedType={accountType}
            onSelect={setAccountType}
          />
        </div>

        <div
          className={`${styles.animateItem} slide-down`}
          style={{ animationDelay: '0.9s' }}
        >
          <ExternalRegisterForm
            accountType={accountType}
            onSubmit={handleRegister}
          />
        </div>
      </div>
    </div>
  );
}
