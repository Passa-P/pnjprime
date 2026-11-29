import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import FeaturePlaceholderPage from '@/pages/FeaturePlaceholderPage';

import ProtectedRoute from '@/routes/ProtectedRoute';
import { ROUTE_ACCESS } from '@/features/auth/constants/routeAccess.constants';
import { ROUTES } from '@/constants/routes.constants';
import { ROLES } from '@/features/auth/constants/roles.constants';
import useAuth from '@/features/auth/hooks/useAuth';

import LandingLayout from '@/layout/LandingLayout/LandingLayout';
import MainLayout from '@/layout/MainLayout/MainLayout';
import PortalLayout from '@/layout/PortalLayout/PortalLayout';

import HomeTransition from '@/routes/HomeTransition';
import LandingPage from '@/pages/public/LandingPage/LandingPage';
import ProfilePage from '@/pages/shared/ProfilePage/ProfilePage';
import ProfileEditPage from '@/pages/shared/ProfileEditPage/ProfileEditPage';
import AuthCardLayout from '@/features/auth/components/AuthCardLayout/AuthCardLayout';
import LoginForm from '@/features/auth/components/LoginForm/LoginForm';
import RegisterSelection from '@/features/auth/components/RegisterSelection/RegisterSelection';
import RegisterExternal from '@/pages/public/RegisterExternal/RegisterExternal';
import SsoLoginForm from '@/features/auth/components/SsoLoginForm/SsoLoginForm';

import ProdukPurchaseCatalog from '@/pages/produk/ProdukPurchaseCatalog/ProdukPurchaseCatalog';
import ProdukDetail from '@/pages/produk/ProdukDetail/ProdukDetail';
import ProdukOrder from '@/pages/produk/ProdukOrder/ProdukOrder';

import ProdukBookingCatalog from '@/pages/produk/ProdukBookingCatalog/ProdukBookingCatalog';
import ProdukBooking from '@/pages/produk/ProdukBooking/ProdukBooking';

import RuanganCatalog from '@/features/ruangan/components/view/RuanganCatalog/RuanganCatalog';
import RuanganDetail from '@/pages/ruangan/RuanganDetail/RuanganDetail';
import RuanganBooking from '@/pages/ruangan/RuanganBooking/RuanganBooking';

import JasaCatalog from '@/features/jasa/components/view/JasaCatalog/JasaCatalog';
import JasaDetail from '@/pages/jasa/JasaDetail/JasaDetail';
import JasaConsultation from '@/pages/jasa/JasaConsultation/JasaConsultation';

import About from '@/pages/public/About/About';
import Information from '@/pages/public/Information/Information';
import Support from '@/pages/public/Support/Support';
import Invoice from '@/pages/invoice/Invoice';

import CustomerDashboard from '@/pages/customer/CustomerDashboard/CustomerDashboard';
import CustomerOrders from '@/pages/Customer/CustomerOrders/CustomerOrders';
import CustomerPayments from '@/pages/Customer/CustomerPayments/CustomerPayments';

import ManageCatalog from '@/pages/shared/CatalogManagement/CatalogManagement';
import CatalogSubmission from '@/pages/shared/CatalogSubmission/CatalogSubmission';
import LayananRequests from '@/pages/admin-rtpu/LayananRequests/LayananRequests';
import LayananVerificationHistory from '@/pages/admin-rtpu/LayananVerificationHistory/LayananVerificationHistory';

import CatalogSubmissionHistory from '@/pages/admin-p3m/CatalogSubmissionHistory/CatalogSubmissionHistory';
import CatalogSubmissionDetail from '@/pages/admin-p3m/CatalogSubmissionDetail/CatalogSubmissionDetail';
import SoldCatalog from '@/pages/shared/SoldCatalog/SoldCatalog';

import CatalogSubmissionList from '@/pages/pimpinan-rtpu/CatalogSubmissionList/CatalogSubmissionList';
import CatalogVerificationHistory from '@/pages/pimpinan-rtpu/CatalogVerificationHistory/CatalogVerificationHistory';
import CatalogVerificationDetail from '@/pages/pimpinan-rtpu/CatalogVerificationDetail/CatalogVerificationDetail';
import Monitoring from '@/pages/direktur/Monitoring/Monitoring';

import SuperAdminDashboard from '@/pages/super-admin/SuperAdminDashboard/SuperAdminDashboard';
import UserManagement from '@/pages/super-admin/UserManagement/UserManagement';
import UserCreate from '@/pages/super-admin/UserCreate/UserCreate';
import UserDetail from '@/pages/super-admin/UserDetail/UserDetail';
import UserEdit from '@/pages/super-admin/UserEdit/UserEdit';
import RoleManagement from '@/pages/super-admin/RoleManagement/RoleManagement';
import RoleCreate from '@/pages/super-admin/RoleCreate/RoleCreate';
import RoleEdit from '@/pages/super-admin/RoleEdit/RoleEdit';
import ActivityLogs from '@/pages/super-admin/ActivityLogs/ActivityLogs';
import MasterDataPage from '@/pages/super-admin/MasterDataPage/MasterDataPage';

import NotFound from '@/pages/public/NotFound/NotFound';

function DashboardPage() {
  const { user } = useAuth();

  switch (user?.role) {
    case ROLES.CUSTOMER:
      return <CustomerDashboard />;

    case ROLES.SUPER_ADMIN:
      return <SuperAdminDashboard />;

    case ROLES.ADMIN_P3M:
      return <FeaturePlaceholderPage title="Dashboard Admin P3M" />;

    case ROLES.ADMIN_PENGELOLA:
      return (
        <FeaturePlaceholderPage
          title={`Dashboard Pengelola — ${user?.jurusan ?? 'Jurusan'}`}
        />
      );

    case ROLES.PIMPINAN_RTPU:
      return <FeaturePlaceholderPage title="Dashboard Pimpinan RTPU" />;

    default:
      return <FeaturePlaceholderPage title="Halaman Tidak Tersedia" />;
  }
}

export default function AppRoutes() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById('portal-scroll-container')?.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
      {/* Home Route dengan Splash Transition */}
      <Route path={ROUTES.HOME} element={<HomeTransition />}>
        <Route element={<LandingLayout />}>
          <Route index element={<LandingPage />} />
        </Route>
      </Route>

      {/* Public Routes dengan MainLayout */}
      <Route element={<MainLayout />}>
        <Route element={<AuthCardLayout />}>
          <Route path={ROUTES.LOGIN} element={<LoginForm />} />
          <Route path={ROUTES.REGISTER} element={<RegisterSelection />} />
        </Route>

        <Route path={ROUTES.REGISTER_SSO} element={<SsoLoginForm />} />
        <Route path={ROUTES.REGISTER_EXTERNAL} element={<RegisterExternal />} />

        <Route path={ROUTES.PRODUK_CATALOG} element={<ProdukPurchaseCatalog />} />
        <Route path={ROUTES.PRODUK_DETAIL} element={<ProdukDetail />} />
        <Route path={ROUTES.PRODUK_ORDER} element={<ProdukOrder />} />

        <Route path={ROUTES.PRODUK_BOOKING_CATALOG} element={<ProdukBookingCatalog />} />
        <Route path={ROUTES.PRODUK_BOOKING_DETAIL} element={<ProdukDetail />} />
        <Route path={ROUTES.PRODUK_BOOKING} element={<ProdukBooking />} />

        <Route path={ROUTES.RUANGAN} element={<RuanganCatalog />} />
        <Route path={ROUTES.RUANGAN_DETAIL} element={<RuanganDetail />} />
        <Route path={ROUTES.RUANGAN_BOOKING} element={<RuanganBooking />} />

        <Route path={ROUTES.JASA} element={<JasaCatalog />} />
        <Route path={ROUTES.JASA_DETAIL} element={<JasaDetail />} />
        <Route path={ROUTES.JASA_CONSULTATION} element={<JasaConsultation />} />

        <Route path={ROUTES.ABOUT} element={<About />} />
        <Route path={ROUTES.INFO} element={<Information />} />
        <Route path={ROUTES.SUPPORT} element={<Support />} />
      </Route>

      {/* Portal Routes: semua halaman terautentikasi */}
      <Route element={<ProtectedRoute />}>
      <Route path={ROUTES.INVOICE} element={<Invoice />} />
        <Route element={<PortalLayout />}>
          <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
          <Route path={ROUTES.PROFILE_EDIT} element={<ProfileEditPage />} />

          {/* Customer */}
          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.MY_ORDERS]} />}>
            <Route path={ROUTES.MY_ORDERS} element={<CustomerOrders />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.PAYMENT]} />}>
            <Route path={ROUTES.PAYMENT} element={<CustomerPayments />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.REFUNDS]} />}>
            <Route path={ROUTES.REFUNDS} element={<FeaturePlaceholderPage title="Pengembalian Dana" />} />
          </Route>

          {/* Admin RTPU dan Admin P3M*/}
          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.CATALOG_MANAGEMENT]} />}>
            <Route path={ROUTES.CATALOG_MANAGEMENT} element={<ManageCatalog />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.CATALOG_SUBMISSION]} />}>
            <Route path={ROUTES.CATALOG_SUBMISSION} element={<CatalogSubmission />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.SOLD_CATALOG]} />}>
            <Route path={ROUTES.SOLD_CATALOG} element={<SoldCatalog />} />
          </Route>

          {/* Admin RTPU */}
          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.LAYANAN_REQUESTS]} />}>
            <Route path={ROUTES.LAYANAN_REQUESTS} element={<LayananRequests />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.LAYANAN_VERIFICATION_HISTORY]} />}>
            <Route path={ROUTES.LAYANAN_VERIFICATION_HISTORY} element={<LayananVerificationHistory />} />
          </Route>

          {/* Admin P3M */}
          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.CATALOG_SUBMISSION_HISTORY]} />}>
            <Route path={ROUTES.CATALOG_SUBMISSION_HISTORY} element={<CatalogSubmissionHistory />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.CATALOG_SUBMISSION_DETAIL]} />}>
            <Route path={ROUTES.CATALOG_SUBMISSION_DETAIL} element={<CatalogSubmissionDetail />} />
          </Route>

          {/* Pimpinan RTPU dan Super Admin*/}
          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.CATALOG_SUBMISSION_LIST]} />}>
            <Route path={ROUTES.CATALOG_SUBMISSION_LIST} element={<CatalogSubmissionList />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.CATALOG_VERIFICATION_HISTORY]} />}>
            <Route path={ROUTES.CATALOG_VERIFICATION_HISTORY} element={<CatalogVerificationHistory />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.CATALOG_VERIFICATION_DETAIL]} />}>
            <Route path={ROUTES.CATALOG_VERIFICATION_DETAIL} element={<CatalogVerificationDetail />} />
          </Route>

          {/* Pimpinan RTPU dan Direktur */}
          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.MONITORING]} />}>
            <Route path={ROUTES.MONITORING} element={<Monitoring />} />
          </Route>

          {/* Super Admin */}
          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.USER_MANAGEMENT]} />}>
            <Route path={ROUTES.USER_MANAGEMENT} element={<UserManagement />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.USER_CREATE]} />}>
            <Route path={ROUTES.USER_CREATE} element={<UserCreate />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.USER_DETAIL]} />}>
            <Route path={ROUTES.USER_DETAIL} element={<UserDetail />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.USER_EDIT]} />}>
            <Route path={ROUTES.USER_EDIT} element={<UserEdit />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.ROLE_MANAGEMENT]} />}>
            <Route path={ROUTES.ROLE_MANAGEMENT} element={<RoleManagement />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.ROLE_CREATE]} />}>
            <Route path={ROUTES.ROLE_CREATE} element={<RoleCreate />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.ROLE_EDIT]} />}>
            <Route path={ROUTES.ROLE_EDIT} element={<RoleEdit />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.ACTIVITY_LOG]} />}>
            <Route path={ROUTES.ACTIVITY_LOG} element={<ActivityLogs />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.MASTER_DATA]} />}>
            <Route path={ROUTES.MASTER_DATA} element={<MasterDataPage />} />
          </Route>
        </Route>
      </Route>

      {/* Fallback Route jika URL tidak valid */}
      <Route element={<LandingLayout />}>
        <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
      </Route>
    </Routes>
  );
}