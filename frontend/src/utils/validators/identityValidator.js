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

// ---- Untuk form yang mewajibkan identitas (mis. booking Step 2) ----

// NIK: hanya digit, maksimal 16 (dipakai di onChange)
export const sanitizeKtpNumber = (value) =>
  String(value || '').replace(/\D/g, '').slice(0, 16);

export const validateKtpNumberRequired = (value) => {
  if (!value || !String(value).trim()) return 'Nomor KTP wajib diisi.';
  return validateKtpNumber(value);
};

// NPWP 16 digit; tampil 001.234.567.8-012.345 (pola 3-3-3-1-3-3)
export const formatNpwp16 = (value) => {
  const d = String(value || '').replace(/\D/g, '').slice(0, 16);
  const parts = [
    d.slice(0, 3), d.slice(3, 6), d.slice(6, 9),
    d.slice(9, 10), d.slice(10, 13), d.slice(13, 16),
  ];
  let out = parts[0];
  if (parts[1]) out += `.${parts[1]}`;
  if (parts[2]) out += `.${parts[2]}`;
  if (parts[3]) out += `.${parts[3]}`;
  if (parts[4]) out += `-${parts[4]}`;
  if (parts[5]) out += `.${parts[5]}`;
  return out;
};

export const validateNpwp16Number = (value) => {
  if (!value || !value.trim()) return '';

  const digits = value.replace(/\D/g, '');

  return digits.length === 16
    ? ''
    : 'Nomor NPWP harus terdiri dari 16 digit angka.';
};

export const validateNpwp16Required = (value) => {
  if (!value || !String(value).trim()) return 'Nomor NPWP wajib diisi.';
  return validateNpwp16Number(value);
};