import { Navigate, Outlet, useLocation, Link } from 'react-router-dom';

import useAuth from '@/features/auth/hooks/useAuth';
import { ROUTES } from '@/constants/routes.constants';

export default function ProtectedRoute({ allowedRoles }) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // Tunggu sampai session selesai di-restore dari localStorage
  // sebelum memutuskan redirect — mencegah flash redirect ke /login
  if (isLoading) {
    return null; // atau komponen loading/spinner global
  }

  if (!isAuthenticated) {
    const isLoggingOut = sessionStorage.getItem('logout_in_progress') === '1';

    return (
      <Navigate
        to={ROUTES.LOGIN}
        replace
        state={isLoggingOut ? { fromLogout: true } : { from: location }}
      />
    );
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div>
        <h2>Akses Ditolak</h2>
        <p>Anda tidak memiliki izin untuk membuka halaman ini.</p>
        <Link to={ROUTES.DASHBOARD}>Kembali ke Dashboard</Link>
      </div>
    );
  }

  return <Outlet />;
}
