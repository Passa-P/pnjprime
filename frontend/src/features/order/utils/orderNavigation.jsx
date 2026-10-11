import { generatePath } from 'react-router-dom';
import { ROUTES } from '@/constants/routes.constants.js';

const getOrderStep = (row) => {
  if (
    row.offeringsType === 'purchase' &&
    row.orderStatus === 'approved' &&
    row.paymentStatusCode === 'paid'
  ) {
    return 3;
  }

  if (
    row.offeringsType === 'room' &&
    row.orderStatus === 'approved' &&
    row.paymentStatusCode === 'waiting'
  ) {
    return 4;
  }

    if (
    row.offeringsType === 'purchase' &&
    row.orderStatus === 'pending' &&
    row.paymentStatusCode === 'paid'
  ) {
    return 3;
  }

  return null;
};

export default function getOrderNavigation(row) {
  const routeMap = {
    purchase: ROUTES.PRODUCT_ORDER,
    booking: ROUTES.PRODUCT_BOOKING,
    room: ROUTES.ROOM_BOOKING,
  };

  const route = routeMap[row.offeringsType];
  const step = getOrderStep(row);

  if (!route || !step || !row.offeringId || !row.id) {
    return null;
  }

  const pathname = generatePath(route, {
    id: row.offeringId,
  });

  return {
    pathname,
    state: {
      orderId: row.Id,
      step,
      bookingStatus: row.orderStatus,
    },
  };
}
