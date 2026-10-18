
import useAuth from '@/features/auth/hooks/useAuth';
import { ROLES } from '@/features/auth/constants/roles.constants';

import CustomerDashboard from '@/pages/Customer/CustomerDashboard/CustomerDashboard';

function DashboardPlaceholder({ title, description }) {
  return (
    <section>
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  );
}

export default function DashboardResolver() {
  const { user } = useAuth();

  switch (user?.role) {
    case ROLES.CUSTOMER:
      return <CustomerDashboard />;

    case ROLES.ADMIN_RTPU:
      return (
        <DashboardPlaceholder
          title="Dashboard Admin RTPU"
          description="Kelola produk, ruangan, pelayanan jasa, dan pengajuan layanan."
        />
      );

    case ROLES.ADMIN_P3M:
      return (
        <DashboardPlaceholder
          title="Dashboard Admin P3M"
          description="Ajukan produk dan pantau riwayat pengajuan produk."
        />
      );

    case ROLES.PIMPINAN_RTPU:
      return (
        <DashboardPlaceholder
          title="Dashboard Pimpinan RTPU"
          description="Periksa pengajuan produk dan pantau riwayat produk."
        />
      );

    case ROLES.DIREKTUR:
      return (
        <DashboardPlaceholder
          title="Dashboard Direktur"
          description="Pantau riwayat dan perkembangan produk."
        />
      );

    case ROLES.SUPER_ADMIN:
      return (
        <DashboardPlaceholder
          title="Dashboard Super Admin"
          description="Kelola akun pengguna dan pengaturan role."
        />
      );

    default:
      return <p>Role pengguna tidak dikenali.</p>;
  }
}
