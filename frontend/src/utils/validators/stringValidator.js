export const validateRequired = (value, label = 'Field') => {
  if (value == null || !String(value).trim()) {
    return `${label} wajib diisi.`;
  }

  return '';
};