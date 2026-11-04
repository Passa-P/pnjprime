export const validateEmail = (value) => {
  if (!value || !value.trim()) {
    return 'Email wajib diisi.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(value.trim())) {
    return 'Format email tidak valid.';
  }

  return '';
};