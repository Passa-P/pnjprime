export const initialEditRuanganData = {
  id: 1,
  layananType: 'ruanganBooking',
  name: 'Auditorium Utama PNJ',
  code: 'ROOM-1312-8976',
  location: 'Gedung UT Lt. 3',
  type: 'auditorium',
  layout: 'theater',
  capacity: '200',
  description:
    'Ruangan auditorium serbaguna dengan fasilitas panggung, pencahayaan lengkap, dan sistem pendingin ruangan untuk acara skala besar.',
  publicRate: '2500000',
  internalRate: '1500000',
  duration: '1',
  images: ['/src/assets/images/ruangan-image.png'],
  facilities: [
    { id: 1, name: 'Monitor', price: '50000', qty: 2, checked: true },
    { id: 2, name: 'Proyektor & Layar', price: '150000', qty: 1, checked: true },
    {
      id: 3,
      name: 'Sistem Audio (Mic & Speaker)',
      price: '200000',
      qty: 1,
      checked: true,
    },
    { id: 4, name: 'Tim Teknisi', price: '100000', qty: 2, checked: true },
  ],
};

export default initialEditRuanganData;