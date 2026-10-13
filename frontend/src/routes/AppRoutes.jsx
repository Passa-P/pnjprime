import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import { ROUTES } from '@/constants/routes.constants';

import LandingLayout from '@/layout/LandingLayout/LandingLayout';
import MainLayout from '@/layout/MainLayout/MainLayout';
import PortalLayout from '@/layout/PortalLayout/PortalLayout';

import LandingPage from '@/pages/LandingPage/LandingPage';

import AuthCardLayout from '@/features/auth/components/AuthCardLayout/AuthCardLayout';
import LoginForm from '@/features/auth/components/LoginForm/LoginForm';
import RegisterSelection from '@/features/auth/components/RegisterSelection/RegisterSelection';
import RegisterExternal from '@/pages/RegisterExternal/RegisterExternal';
import SsoLoginForm from '@/features/auth/components/SsoLoginForm/SsoLoginForm';

import ProductCatalog from '@/features/product/components/ProductCatalog/ProductCatalog';
import ProductDetail from '@/pages/ProductDetail/ProductDetail';
import ProductOrder from '@/pages/ProductOrder/ProductOrder';
import ProductBooking from '@/pages/ProductBooking/ProductBooking';

import RoomCatalog from '@/features/room/components/RoomCatalog/RoomCatalog';
import RoomDetail from '@/pages/RoomDetail/RoomDetail';
import RoomBooking from '@/pages/RoomBooking/RoomBooking';

import ServiceCatalog from '@/features/service/components/ServiceCatalog/ServiceCatalog';
import ServiceDetail from '@/pages/ServiceDetail/ServiceDetail';
import ServiceConsultation from '@/pages/ServiceConsultation/ServiceConsultation';

import About from '@/pages/About/About';
import Information from '@/pages/Information/Information';
import Support from '@/pages/Support/Support';

import CustomerDashboard from '@/pages/Customer/CustomerDashboard/CustomerDashboard';
import CustomerOrders from '@/pages/Customer/CustomerOrders/CustomerOrders';
import CustomerPayments from '@/pages/Customer/CustomerPayments/CustomerPayments';

import NotFound from '@/pages/NotFound/NotFound';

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

        <Route path={ROUTES.PRODUCT} element={<ProductCatalog />} />
        <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetail />} />
        <Route path={ROUTES.PRODUCT_ORDER} element={<ProductOrder />} />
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

      {/* Portal Routes (Terautentikasi) dengan PortalLayout */}
      <Route element={<PortalLayout />}>
        <Route path={ROUTES.DASHBOARD} element={<CustomerDashboard />} />
        <Route path={ROUTES.MY_ORDERS} element={<CustomerOrders />} />
        <Route path={ROUTES.PAYMENT} element={<CustomerPayments />} />
      </Route>

      {/* Fallback Route jika URL tidak valid */}
      <Route element={<LandingLayout />}>
        <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
      </Route>
    </Routes>
  );
}