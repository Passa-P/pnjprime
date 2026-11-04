export const validatePhone = (value) => {
  if (!value || !value.trim()) {
    return 'Nomor telepon wajib diisi.';
  }

  const normalizedPhone = value.replace(/[\s-]/g, '');
  const phoneRegex = /^(?:\+62|62|0)8\d{8,11}$/;

  if (!phoneRegex.test(normalizedPhone)) {
    return 'Format nomor telepon tidak valid.';
  }

  return '';
};