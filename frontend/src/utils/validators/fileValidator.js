const DEFAULT_MAX_FILE_SIZE = 4 * 1024 * 1024;

const IMAGE_TYPES = ['image/jpeg', 'image/png'];

const DOCUMENT_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export const validateFile = (
  file,
  { maxFileSize = DEFAULT_MAX_FILE_SIZE, allowedFileTypes = IMAGE_TYPES } = {}
) => {
  if (!file) return '';

  if (!allowedFileTypes.includes(file.type)) {
    return 'Format file tidak didukung.';
  }

  if (file.size > maxFileSize) {
    return `Ukuran file maksimal ${maxFileSize / (1024 * 1024)} MB.`;
  }

  return '';
};

// Khusus gambar
export const validateImageFile = (file, options = {}) =>
  validateFile(file, {
    allowedFileTypes: IMAGE_TYPES,
    ...options,
  });

// Khusus dokumen
export const validateDocumentFile = (file, options = {}) =>
  validateFile(file, {
    allowedFileTypes: DOCUMENT_TYPES,
    ...options,
  });
