export const validateRequired = (value, label = 'Field') => {
  if (!value || !value.trim()) {
    return `${label} wajib diisi.`;
  }

  return '';
};