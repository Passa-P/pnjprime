export const JAM_BUKA = '07:00';
export const JAM_TUTUP = '17:00';

export const durasiOptions = [
  { value: '1_jam', label: '1 Jam', jam: 1 },
  { value: '2_jam', label: '2 Jam', jam: 2 },
  { value: '3_jam', label: '3 Jam', jam: 3 },
  { value: '4_jam', label: '4 Jam', jam: 4 },
  { value: '5_jam', label: '5 Jam', jam: 5 },
  { value: '6_jam', label: '6 Jam', jam: 6 },
  {
    value: 'full_day',
    label: `Full Day (${JAM_BUKA} - ${JAM_TUTUP})`,
    jam: 10,
  },
];

// Data lama / kosong dianggap Full Day, sama seperti di backend
export const getDurasiLabel = (value) =>
  durasiOptions.find((d) => d.value === (value || 'full_day'))?.label ?? '-';