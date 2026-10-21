export function formatRupiah(value) {
  if (!value) return '';

  const rawNumber = String(value).replace(/\D/g, '');

  if (!rawNumber) return '';

  return `Rp ${new Intl.NumberFormat('id-ID').format(Number(rawNumber))}`;
}