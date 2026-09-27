import { Routes, Route } from 'react-router-dom';
import { ROUTES } from '../constants/routes.constants';
import LandingLayout from '../layout/LandingLayout/LandingLayout';
import MainLayout from '../layout/MainLayout/MainLayout';
import LandingPage from '../pages/LandingPage/LandingPage';
import LoginForm from '../features/auth/components/LoginForm/LoginForm';
import SignupForm from '../features/auth/components/SignupForm/SignupForm';
import NotFound from '../pages/NotFound/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Landing Route dengan LandingLayout */}
      <Route path={ROUTES.HOME} element={<LandingLayout />}>
        <Route index element={<LandingPage />} />
      </Route>

      {/* Public Routes dengan MainLayout */}
      <Route element={<MainLayout />}>
        <Route path={ROUTES.LOGIN} element={<LoginForm />} />
        <Route path={ROUTES.REGISTER} element={<SignupForm />} />
      </Route>

      {/* Fallback Route jika URL tidak valid */}
      <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
    </Routes>
  );
}
