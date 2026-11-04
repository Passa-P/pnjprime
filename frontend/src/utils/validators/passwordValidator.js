export const validatePassword = (value) => {
  if (!value) {
    return 'Kata sandi wajib diisi.';
  }

  if (value.length < 8) {
    return 'Kata sandi minimal 8 karakter.';
  }

  if (!/[A-Z]/.test(value)) {
    return 'Kata sandi harus mengandung huruf besar.';
  }

  if (!/[a-z]/.test(value)) {
    return 'Kata sandi harus mengandung huruf kecil.';
  }

  if (!/[0-9]/.test(value)) {
    return 'Kata sandi harus mengandung angka.';
  }

  return '';
};

export const validatePasswordConfirmation = (value, password) => {
  if (!value) {
    return 'Konfirmasi kata sandi wajib diisi.';
  }

  if (value !== password) {
    return 'Konfirmasi kata sandi tidak cocok.';
  }

  return '';
};
