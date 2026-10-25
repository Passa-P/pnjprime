import { ROLE_HOME } from '@/features/auth/constants/roleHome.constants';
import { ROUTES } from '@/constants/routes.constants';

export const getRoleHome = (role) => {
  return ROLE_HOME[role] ?? {
    route: ROUTES.HOME,
    label: 'Beranda',
  };
};