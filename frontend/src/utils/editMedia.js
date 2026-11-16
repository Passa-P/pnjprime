const API_ORIGIN = (
  import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
).replace(/\/api\/?$/, '');

export const mediaUrl = (path) =>
  !path ? null : /^https?:/.test(path) ? path : `${API_ORIGIN}/${path.replace(/^\/+/, '')}`;

// Media dari API -> bentuk yang dibaca MultiImageUploader.
// url/preview/src diisi semua karena saya belum melihat file uploader-nya.
export const toUploaderImages = (medias = []) =>
  medias.map((m) => ({
    id: `media-${m.id_media}`,
    mediaId: m.id_media,
    existing: true,
    type: m.tipe_file === 'video' ? 'video' : 'image',
    name: m.nama_file,
    url: mediaUrl(m.url_file),
    preview: mediaUrl(m.url_file),
    src: mediaUrl(m.url_file),
  }));

// Hanya file baru yang dikirim ke backend
export const appendNewMedia = (formData, images) => {
  images.forEach((media) => {
    if (!media.file) return;
    formData.append(media.type === 'video' ? 'video' : 'images[]', media.file);
  });
};

// id media lama yang sudah dibuang user dari uploader
export const removedMediaIds = (originalMedias = [], images = []) => {
  const kept = new Set(images.filter((i) => i.existing).map((i) => i.mediaId));
  return originalMedias.map((m) => m.id_media).filter((id) => !kept.has(id));
};