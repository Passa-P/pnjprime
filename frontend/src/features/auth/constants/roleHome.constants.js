import { ROUTES } from '@/constants/routes.constants';
import { ROLES } from './roles.constants';

export const ROLE_HOME = {
  [ROLES.CUSTOMER]: {
    route: ROUTES.DASHBOARD,
    label: 'Dashboard',
  },

  [ROLES.ADMIN_RTPU]: {
    route: ROUTES.CATALOG_MANAGEMENT,
    label: 'Kelola Katalog',
  },

  [ROLES.ADMIN_P3M]: {
    route: ROUTES.CATALOG_MANAGEMENT,
    label: 'Kelola Katalog',
  },

  [ROLES.ADMIN_PENGELOLA]: {
    route: ROUTES.CATALOG_MANAGEMENT,
    label: 'Kelola Katalog',
  },

  [ROLES.PIMPINAN_RTPU]: {
    route: ROUTES.CATALOG_SUBMISSION_LIST,
    label: 'Pengajuan Katalog',
  },

  [ROLES.DIREKTUR]: {
    route: ROUTES.MONITORING,
    label: 'Pemantauan',
  },

  [ROLES.SUPER_ADMIN]: {
    route: ROUTES.DASHBOARD,
    label: 'Dashboard',
  },
};