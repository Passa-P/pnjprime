import { useEffect, useState } from 'react';

import useInView from '@/hooks/useInView';
import useAuth from '@/features/auth/hooks/useAuth';
import apiClient from '@/lib/apiClient';
import { getMyOrdersApi } from '@/features/order/services/orderService';
import ProfileHero from '@/features/profile/components/view/ProfileHero/ProfileHero';
import ProfileInfoSection from '@/features/profile/components/view/ProfileInfoSection/ProfileInfoSection';
import ProfileActivitySection from '@/features/profile/components/view/ProfileActivitySection/ProfileActivitySection';
import ProfileExternalInfoSection from '@/features/profile/components/view/ProfileExternalInfoSection/ProfileExternalInfoSection';
import UserDocumentsCard from '@/features/profile/components/view/UserDocumentsCard/UserDocumentsCard';
import UploadDocumentForm from '@/features/profile/components/view/UploadDocumentForm/UploadDocumentForm';
import ProfileBackground from '@/features/profile/components/view/ProfileBackground/ProfileBackground';
import getMediaUrl from '@/utils/getMediaUrl';
import avatarImg from '@/assets/images/avatar-placeholder.png';
import styles from './ProfilePage.module.css';
import { formatNpwp16 } from '@/utils/validators/identityValidator';

// Ambil nilai pertama yang terisi dari beberapa kemungkinan nama field
const pick = (obj, keys, fallback = '-') => {
  for (const key of keys) {
    const value = obj?.[key];
    if (value !== undefined && value !== null && value !== '') return value;
  }
  return fallback;
};

const formatJoinDate = (value) => {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const formatTimeAgo = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';

  const diffSeconds = Math.round((date.getTime() - Date.now()) / 1000);
  const units = [
    ['year', 31536000],
    ['month', 2592000],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];
  const rtf = new Intl.RelativeTimeFormat('id', { numeric: 'auto' });

  for (const [unit, seconds] of units) {
    if (Math.abs(diffSeconds) >= seconds) {
      return rtf.format(Math.round(diffSeconds / seconds), unit);
    }
  }
  return 'baru saja';
};

const JENIS_LABEL = {
  Produk: 'Pesanan Produk',
  Ruangan: 'Booking Ruangan',
  Jasa: 'Konsultasi Jasa',
  Campuran: 'Pesanan Layanan',
};

const mapActivity = (order) => ({
  id: `order-${order.id_pengajuan}`,
  title: `${JENIS_LABEL[order.jenis_pengajuan] ?? 'Pesanan'} Dibuat`,
  description: `${order.nomor_booking ?? `Pesanan #${order.id_pengajuan}`} · ${order.status_pengajuan}`,
  timeAgo: formatTimeAgo(order.created_at),
  type: 'blue',
});

// Aktivitas staff: dari GET /api/profil/aktivitas
const mapStaffActivity = (a) => ({
  id: `aktivitas-${a.id}`,
  title: a.title,
  description: a.description,
  timeAgo: formatTimeAgo(a.created_at),
  type: a.type || 'blue',
});

const mapDocument = (doc, index) => ({
  id: doc.id_dokumen ?? doc.id ?? `doc-${index}`,
  name: pick(doc, ['nama_dokumen', 'tipe_dokumen', 'jenis_dokumen', 'name'], 'Dokumen'),
  docNumber: pick(doc, ['nomor_dokumen', 'nomor', 'no_dokumen', 'docNumber']),
  status: pick(doc, ['status_verifikasi', 'status'], 'Pending'),
  fileAvailable: Boolean(doc.url_file ?? doc.file ?? doc.path_file),
  downloadUrl: getMediaUrl({ url_file: doc.url_file ?? doc.file ?? doc.path_file }) || '#',
});

export default function ProfilePage() {
  const { ref: sectionRef, isInView } = useInView();
  const { user } = useAuth();
  const [profil, setProfil] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [activities, setActivities] = useState([]);
  const [isLoadingActivities, setIsLoadingActivities] = useState(true);

  const loadData = () => {
    let alive = true;

    // /profil/aktivitas hanya untuk staff; Customer akan 403
    const isStaff = Boolean(user?.role) && user.role !== 'customer';

    Promise.allSettled([
      apiClient.get('/pemesan/profil'),
      getMyOrdersApi(),
      isStaff ? apiClient.get('/profil/aktivitas') : Promise.resolve(null),
    ]).then(([profilRes, ordersRes, logRes]) => {
      if (!alive) return;

      if (profilRes.status === 'fulfilled') {
        const data = profilRes.value.data?.data ?? {};
        setProfil(data);
        const dok = data.dokumen ?? {};
        const rows = [
          { id: 'ktp', name: 'KTP', number: dok.no_ktp, has: dok.has_file_ktp },
          { id: 'npwp', name: 'NPWP', number: dok.no_npwp, has: dok.has_file_npwp },
          {
            id: 'npwp_perusahaan',
            name: 'NPWP Perusahaan',
            number: dok.no_npwp_perusahaan
              ? formatNpwp16(dok.no_npwp_perusahaan)
              : null,
            has: dok.has_file_npwp_perusahaan,
          },
          {
            id: 'ktm',
            name: 'KTM / Kartu Identitas',
            number: data.nim_nip,
            has: dok.has_file_ktm,
          },
        ];
        setDocuments(
          rows
            .filter((r) => r.number || r.has)
            .map((r) => ({
              id: r.id,
              name: r.name,
              docNumber: r.number || '-',
              status: r.has ? 'Tersedia' : 'Belum ada file',
              fileAvailable: Boolean(r.has),
              fileUrl: r.has ? `/pemesan/dokumen/${r.id}` : null,
            }))
        );
      } else {
        console.error(
          'Gagal memuat profil:',
          profilRes.reason?.response?.data || profilRes.reason?.message
        );
      }

      // Customer: dari pesanan. Staff: dari log aktivitas.
      const fromOrders =
        ordersRes.status === 'fulfilled' && Array.isArray(ordersRes.value)
          ? ordersRes.value.slice(0, 5).map(mapActivity)
          : [];
      const fromLog =
        logRes.status === 'fulfilled' && logRes.value
          ? (logRes.value.data?.data ?? []).map(mapStaffActivity)
          : [];

      setActivities(fromOrders.length > 0 ? fromOrders : fromLog);
      }).finally(() => {
        if (alive) {
          setIsLoadingActivities(false);
        }
      });

    return () => {
      alive = false;
    };
  };

  useEffect(loadData, []);

  // Data profil dari server; useAuth hanya cadangan
  const source = { ...user, ...(profil?.user ?? {}), ...(profil ?? {}) };

  const profileData = {
    fullName: pick(source, ['nama_user', 'name', 'nama']),
    email: pick(source, ['email']),
    // username: pick(source, ['username']),
    phone: pick(source, ['no_telp', 'noTelp', 'phone']),
    nipNim: pick(source, ['nim_nip', 'nim', 'nip', 'nipNim']),
    jurusan: pick(source, ['jurusan']),
    joinedDate: formatJoinDate(source.created_at),
    avatar: source.avatar ? getMediaUrl({ url_file: source.avatar }) || avatarImg : avatarImg,
    userCategory: pick(source, ['userCategory', 'kategori_user'], 'eksternal'),
    userType: pick(source, ['role']),
    identityNumber: pick(profil?.dokumen, ['no_ktp'], pick(source, ['no_ktp', 'identityNumber'])),
    address: pick(source, ['alamat', 'address']),
    npwpNumber: pick(profil?.dokumen, ['no_npwp'], pick(source, ['no_npwp', 'npwpNumber'])),
  };

  const isCivitas = profileData.userCategory === 'civitas_pnj';

  return (
    <div className={styles.pageContainer}>
      <ProfileBackground />

      <div ref={sectionRef} className={styles.contentWrapper}>
        <div
          className={`${styles.profileItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: '0.1s' }}
        >
          <ProfileHero profileData={profileData} />
        </div>

        {isCivitas ? (
          <div
            className={`${styles.profileItem} ${isInView ? 'slide-down' : ''}`}
            style={{ animationDelay: '0.3s' }}
          >
            <ProfileInfoSection profileData={profileData} />
          </div>
        ) : (
          <div className={styles.twoColumnGrid}>
            <div
              className={`${styles.profileItem} ${isInView ? 'slide-down' : ''}`}
              style={{ animationDelay: '0.3s' }}
            >
              <ProfileInfoSection profileData={profileData} />
            </div>

            <div
              className={`${styles.profileItem} ${isInView ? 'slide-down' : ''}`}
              style={{ animationDelay: '0.5s' }}
            >
              <ProfileExternalInfoSection profileData={profileData} />
            </div>

            <div
              className={`${styles.profileItem} ${isInView ? 'slide-down' : ''}`}
              style={{ animationDelay: '0.5s' }}
            >
              <UserDocumentsCard documents={documents} />
            </div>

            <div
              className={`${styles.profileItem} ${isInView ? 'slide-down' : ''}`}
              style={{ animationDelay: '0.7s' }}
            >
              <UploadDocumentForm onUploaded={loadData} />
            </div>
          </div>
        )}

        <div
          className={`${styles.profileItem} ${isInView ? 'slide-down' : ''}`}
          style={{ animationDelay: isCivitas ? '0.5s' : '0.9s' }}
        >
          <ProfileActivitySection
            activities={activities}
            loading={isLoadingActivities}
          />
        </div>
      </div>
    </div>
  );
}