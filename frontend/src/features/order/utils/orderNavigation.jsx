import { generatePath } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants.js';

const ORDER_FLOW_CONFIG = {
  productOrder: {
    route: ROUTES.PRODUCT_ORDER,
    stepMapping: {
      pending: { waiting: 2, paid: 3 },
      approved: { paid: 3 },
      cancelled: { paid: 3, failed: 3 },
    },
    statusMapping: {
      pending: { paid: 'pending' },
      approved: { paid: 'approved' },
      cancelled: { paid: 'cancelled', failed: 'cancelled' },
    },
  },

  productBooking: {
    route: ROUTES.PRODUCT_BOOKING,
    stepMapping: {
      pending: { unpaid: 3 },
      approved: { waiting: 3, paid: 3 },
      cancelled: { unpaid: 3, waiting: 3, paid: 3, expired: 4 },
    },
    statusMapping: {
      pending: { unpaid: 'review' },
      approved: { waiting: 'approved', paid: 'approved' },
      cancelled: {
        unpaid: 'cancelled',
        waiting: 'cancelled',
        paid: 'cancelled',
        expired: 'cancelled',
      },
    },
  },

  roomBooking: {
    route: ROUTES.ROOM_BOOKING,
    stepMapping: {
      pending: { unpaid: 4 },
      approved: { waiting: 4, paid: 4 },
      cancelled: { unpaid: 4, waiting: 4, paid: 4, expired: 4 },
    },
    statusMapping: {
      pending: { unpaid: 'pending' },
      approved: { waiting: 'approved', paid: 'approved' },
      cancelled: {
        unpaid: 'cancelled',
        waiting: 'cancelled',
        paid: 'cancelled',
        expired: 'cancelled',
      },
    },
  },
};

export default function getOrderNavigation(row) {
  const config = ORDER_FLOW_CONFIG[row.offeringsType];

  if (!config || !row.offeringId || !row.id) {
    return null;
  }

  const currentStep = config.stepMapping[row.orderStatus]?.[row.paymentStatus];

  if (!currentStep) {
    return null;
  }

  const bookingStatus =
    config.statusMapping[row.orderStatus]?.[row.paymentStatus];

  return {
    pathname: generatePath(config.route, {
      id: row.offeringId,
    }),
    state: {
      orderId: row.id,
      currentStep,
      bookingStatus,
      isAdmin: true,
    },
  };
}
