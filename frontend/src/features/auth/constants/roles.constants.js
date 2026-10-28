
export const ROLES = {
  CUSTOMER: 'customer',
  ADMIN_RTPU: 'admin_rtpu',
  ADMIN_P3M: 'admin_p3m',
  ADMIN_PENGELOLA: 'admin_pengelola',
  PIMPINAN_RTPU: 'pimpinan_rtpu',
  DIREKTUR: 'direktur',
  SUPER_ADMIN: 'super_admin',
};

export const ROLE_LABELS = {
  [ROLES.CUSTOMER]: 'Customer',
  [ROLES.ADMIN_RTPU]: 'Admin RTPU',
  [ROLES.ADMIN_P3M]: 'Admin P3M',
  [ROLES.ADMIN_PENGELOLA]: 'Admin Pengelola',
  [ROLES.PIMPINAN_RTPU]: 'Pimpinan RTPU',
  [ROLES.DIREKTUR]: 'Direktur',
  [ROLES.SUPER_ADMIN]: 'Super Admin',
};

export const ALL_ROLES = Object.values(ROLES);
