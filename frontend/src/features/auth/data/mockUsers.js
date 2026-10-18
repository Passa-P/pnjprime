
import { ROLES } from '@/features/auth/constants/roles.constants';

export const MOCK_USERS = [
  {
    id: 1,
    name: 'Customer PNJ',
    username: 'customer',
    email: 'customer@pnj.ac.id',
    password: 'pnj123',
    role: ROLES.CUSTOMER,
  },
  {
    id: 2,
    name: 'Admin RTPU',
    username: 'admin.rtpu',
    email: 'admin.rtpu@pnj.ac.id',
    password: 'pnj123',
    role: ROLES.ADMIN_RTPU,
  },
  {
    id: 3,
    name: 'Admin P3M',
    username: 'admin.p3m',
    email: 'admin.p3m@pnj.ac.id',
    password: 'pnj123',
    role: ROLES.ADMIN_P3M,
  },
  {
    id: 4,
    name: 'Pimpinan RTPU',
    username: 'pimpinan.rtpu',
    email: 'pimpinan.rtpu@pnj.ac.id',
    password: 'pnj123',
    role: ROLES.PIMPINAN_RTPU,
  },
  {
    id: 5,
    name: 'Direktur',
    username: 'direktur',
    email: 'direktur@pnj.ac.id',
    password: 'pnj123',
    role: ROLES.DIREKTUR,
  },
  {
    id: 6,
    name: 'Super Admin',
    username: 'superadmin',
    email: 'superadmin@pnj.ac.id',
    password: 'pnj123',
    role: ROLES.SUPER_ADMIN,
  },
];
