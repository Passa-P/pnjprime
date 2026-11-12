import { Navigate, Outlet, useLocation } from 'react-router-dom';

import useAuth from '@/features/auth/hooks/useAuth';
import { ROUTES } from '@/constants/routes.constants';
import {
  ROUTE_ACCESS,
  ROUTE_PERMISSIONS,
} from '@/features/auth/constants/routeAccess.constants';
import AccessDenied from '@/pages/public/AccessDenied/AccessDenied';

export default function ProtectedRoute({
  allowedRoles,
  requiredPermission,
  requiredAction,
  route,
}) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return null;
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

  // 1. Verifikasi Role jika dibatasi
  const effectiveRoles = allowedRoles || (route ? ROUTE_ACCESS[route] : null);
  if (effectiveRoles && !effectiveRoles.includes(user.role)) {
    return (
      <AccessDenied
        title="Akses Ditolak"
        message={`Halaman ini tidak dapat diakses oleh role "${user.roleLabel || user.role}".`}
      />
    );
  }

  // 2. Verifikasi Hak Akses Fitur (Permission)
  let permConfig = null;
  if (requiredPermission) {
    permConfig = { permission: requiredPermission, action: requiredAction };
  } else if (route && ROUTE_PERMISSIONS[route]) {
    permConfig = ROUTE_PERMISSIONS[route];
  } else if (allowedRoles) {
    const matchedRouteEntry = Object.entries(ROUTE_ACCESS).find(
      ([, roles]) => roles === allowedRoles
    );
    if (matchedRouteEntry && ROUTE_PERMISSIONS[matchedRouteEntry[0]]) {
      permConfig = ROUTE_PERMISSIONS[matchedRouteEntry[0]];
    }
  }

  if (permConfig?.permission) {
    const userPermissions = user.permissions || {};
    const hasFeature = Boolean(userPermissions[permConfig.permission]);

    if (!hasFeature) {
      return (
        <AccessDenied
          title="Akses Fitur Ditolak"
          message={`Role Anda (${user.roleLabel || user.role}) tidak memiliki izin untuk fitur "${permConfig.permission}".`}
        />
      );
    }

    if (permConfig.action) {
      const hasAction = Boolean(
        userPermissions[permConfig.permission]?.[permConfig.action]
      );
      if (!hasAction) {
        return (
          <AccessDenied
            title="Akses Aksi Ditolak"
            message={`Anda tidak memiliki izin "${permConfig.action}" pada fitur "${permConfig.permission}".`}
          />
        );
      }
    }
  }

  return <Outlet />;
}
