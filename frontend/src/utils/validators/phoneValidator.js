export const validatePhone = (value) => {
  if (!value || !value.trim()) {
    return 'Nomor telepon wajib diisi.';
  }

  const normalizedPhone = value.replace(/[\s-]/g, '');
  const phoneRegex = /^(?:\+62|62|0)8\d{8,11}$/;

  if (!phoneRegex.test(normalizedPhone)) {
    return 'Nomor telepon harus diawali 08 (atau +62) dan terdiri dari 10 sampai 13 digit.';
  }

  return '';
};