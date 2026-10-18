import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import DashboardResolver from '@/pages/DashboardResolver';
import FeaturePlaceholderPage from '@/pages/FeaturePlaceholderPage';

import ProtectedRoute from '@/routes/ProtectedRoute';
import { ROUTE_ACCESS } from '@/features/auth/constants/routeAccess.constants';
import { ROUTES } from '@/constants/routes.constants';

import LandingLayout from '@/layout/LandingLayout/LandingLayout';
import MainLayout from '@/layout/MainLayout/MainLayout';
import PortalLayout from '@/layout/PortalLayout/PortalLayout';

import LandingPage from '@/pages/public/LandingPage/LandingPage';

import AuthCardLayout from '@/features/auth/components/AuthCardLayout/AuthCardLayout';
import LoginForm from '@/features/auth/components/LoginForm/LoginForm';
import RegisterSelection from '@/features/auth/components/RegisterSelection/RegisterSelection';
import RegisterExternal from '@/pages/public/RegisterExternal/RegisterExternal';
import SsoLoginForm from '@/features/auth/components/SsoLoginForm/SsoLoginForm';

import ProductPurchaseCatalog from '@/pages/product/ProductPurchaseCatalog/ProductPurchaseCatalog';
import ProductDetail from '@/pages/product/ProductDetail/ProductDetail';
import ProductOrder from '@/pages/product/ProductOrder/ProductOrder';

import ProductBookingCatalog from '@/pages/product/ProductBookingCatalog/ProductBookingCatalog';
import ProductBooking from '@/pages/product/ProductBooking/ProductBooking';

import RoomCatalog from '@/features/room/components/RoomCatalog/RoomCatalog';
import RoomDetail from '@/pages/room/RoomDetail/RoomDetail';
import RoomBooking from '@/pages/room/RoomBooking/RoomBooking';

import ServiceCatalog from '@/features/service/components/ServiceCatalog/ServiceCatalog';
import ServiceDetail from '@/pages/service/ServiceDetail/ServiceDetail';
import ServiceConsultation from '@/pages/service/ServiceConsultation/ServiceConsultation';

import About from '@/pages/public/About/About';
import Information from '@/pages/public/Information/Information';
import Support from '@/pages/public/Support/Support';

import CustomerOrders from '@/pages/Customer/CustomerOrders/CustomerOrders';
import CustomerPayments from '@/pages/Customer/CustomerPayments/CustomerPayments';

import NotFound from '@/pages/public/NotFound/NotFound';

export default function AppRoutes() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
      {/* Landing Route dengan LandingLayout */}
      <Route path={ROUTES.HOME} element={<LandingLayout />}>
        <Route index element={<LandingPage />} />
      </Route>

      {/* Public Routes dengan MainLayout */}
      <Route element={<MainLayout />}>
        <Route element={<AuthCardLayout />}>
          <Route path={ROUTES.LOGIN} element={<LoginForm />} />
          <Route path={ROUTES.REGISTER} element={<RegisterSelection />} />
        </Route>
        <Route path={ROUTES.REGISTER_SSO} element={<SsoLoginForm />} />
        <Route path={ROUTES.REGISTER_EXTERNAL} element={<RegisterExternal />} />

        <Route path={ROUTES.PRODUCT_CATALOG} element={<ProductPurchaseCatalog />} />
        <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetail />} />
        <Route path={ROUTES.PRODUCT_ORDER} element={<ProductOrder />} />

        <Route path={ROUTES.PRODUCT_BOOKING_CATALOG} element={<ProductBookingCatalog />} />
        <Route path={ROUTES.PRODUCT_BOOKING_DETAIL} element={<ProductDetail />} />
        <Route path={ROUTES.PRODUCT_BOOKING} element={<ProductBooking />} />

        <Route path={ROUTES.ROOM} element={<RoomCatalog />} />
        <Route path={ROUTES.ROOM_DETAIL} element={<RoomDetail />} />
        <Route path={ROUTES.ROOM_BOOKING} element={<RoomBooking />} />

        <Route path={ROUTES.SERVICE} element={<ServiceCatalog />} />
        <Route path={ROUTES.SERVICE_DETAIL} element={<ServiceDetail />} />
        <Route path={ROUTES.SERVICE_CONSULTATION} element={<ServiceConsultation />} />

        <Route path={ROUTES.ABOUT} element={<About />} />
        <Route path={ROUTES.INFO} element={<Information />} />
        <Route path={ROUTES.SUPPORT} element={<Support />} />
      </Route>

      {/* Portal Routes: semua halaman terautentikasi*/}
      <Route element={<ProtectedRoute />}>
        <Route element={<PortalLayout />}>
          <Route path={ROUTES.DASHBOARD} element={<DashboardResolver />} />

          {/* Customer */}
          <Route
            element={
              <ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.MY_ORDERS]} />
            }
          >
            <Route path={ROUTES.MY_ORDERS} element={<CustomerOrders />} />
          </Route>

          <Route
            element={
              <ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.PAYMENT]} />
            }
          >
            <Route path={ROUTES.PAYMENT} element={<CustomerPayments />} />
          </Route>

          <Route
            element={
              <ProtectedRoute allowedRoles={ROUTE_ACCESS[ROUTES.REFUNDS]} />
            }
          >
            <Route
              path={ROUTES.REFUNDS}
              element={<FeaturePlaceholderPage title="Pengembalian Dana" />}
            />
          </Route>

          {/* Admin RTPU */}
          <Route
            element={
              <ProtectedRoute
                allowedRoles={ROUTE_ACCESS[ROUTES.PRODUCT_MANAGEMENT]}
              />
            }
          >
            <Route
              path={ROUTES.PRODUCT_MANAGEMENT}
              element={<FeaturePlaceholderPage title="Manajemen Produk" />}
            />
          </Route>

          <Route
            element={
              <ProtectedRoute
                allowedRoles={ROUTE_ACCESS[ROUTES.ROOM_MANAGEMENT]}
              />
            }
          >
            <Route
              path={ROUTES.ROOM_MANAGEMENT}
              element={<FeaturePlaceholderPage title="Manajemen Ruangan" />}
            />
          </Route>

          <Route
            element={
              <ProtectedRoute
                allowedRoles={ROUTE_ACCESS[ROUTES.SERVICE_MANAGEMENT]}
              />
            }
          >
            <Route
              path={ROUTES.SERVICE_MANAGEMENT}
              element={<FeaturePlaceholderPage title="Manajemen Jasa" />}
            />
          </Route>

          <Route
            element={
              <ProtectedRoute
                allowedRoles={ROUTE_ACCESS[ROUTES.SERVICE_REQUESTS]}
              />
            }
          >
            <Route
              path={ROUTES.SERVICE_REQUESTS}
              element={<FeaturePlaceholderPage title="Pengajuan Jasa" />}
            />
          </Route>

          {/* Admin P3M dan Pimpinan RTPU */}
          <Route
            element={
              <ProtectedRoute
                allowedRoles={ROUTE_ACCESS[ROUTES.PRODUCT_SUBMISSIONS]}
              />
            }
          >
            <Route
              path={ROUTES.PRODUCT_SUBMISSIONS}
              element={<FeaturePlaceholderPage title="Pengajuan Produk" />}
            />
          </Route>

          <Route
            element={
              <ProtectedRoute
                allowedRoles={ROUTE_ACCESS[ROUTES.PRODUCT_SUBMISSION_HISTORY]}
              />
            }
          >
            <Route
              path={ROUTES.PRODUCT_SUBMISSION_HISTORY}
              element={
                <FeaturePlaceholderPage title="Riwayat Pengajuan Produk" />
              }
            />
          </Route>

          {/* Pimpinan RTPU dan Direktur */}
          <Route
            element={
              <ProtectedRoute
                allowedRoles={ROUTE_ACCESS[ROUTES.PRODUCT_MONITORING]}
              />
            }
          >
            <Route
              path={ROUTES.PRODUCT_MONITORING}
              element={<FeaturePlaceholderPage title="Monitoring Produk" />}
            />
          </Route>

          {/* Super Admin */}
          <Route
            element={
              <ProtectedRoute
                allowedRoles={ROUTE_ACCESS[ROUTES.ACCOUNT_MANAGEMENT]}
              />
            }
          >
            <Route
              path={ROUTES.ACCOUNT_MANAGEMENT}
              element={<FeaturePlaceholderPage title="Manajemen Akun" />}
            />
          </Route>

          <Route
            element={
              <ProtectedRoute
                allowedRoles={ROUTE_ACCESS[ROUTES.ROLE_MANAGEMENT]}
              />
            }
          >
            <Route
              path={ROUTES.ROLE_MANAGEMENT}
              element={<FeaturePlaceholderPage title="Manajemen Role" />}
            />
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
