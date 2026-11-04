export const validateKtpNumber = (value) => {
  if (!value || !value.trim()) return '';

  const normalizedValue = value.replace(/\D/g, '');

  if (!/^\d{16}$/.test(normalizedValue)) {
    return 'Nomor KTP harus terdiri dari 16 digit angka.';
  }

  return '';
};

export const validateNpwpNumber = (value) => {
  if (!value || !value.trim()) return '';

  const normalizedValue = value.replace(/\D/g, '');

  if (!/^(15|16)$/.test(String(normalizedValue.length))) {
    return 'Nomor NPWP harus terdiri dari 15 atau 16 digit angka.';
  }

  return '';
};