import apiClient from '@/lib/apiClient';

export default function getMediaUrl(media) {
  if (!media) return null;

  const raw = media.url_file || media.url || media.path;
  if (!raw) return null;

  // Sudah berupa URL penuh
  if (/^https?:\/\//i.test(raw)) return raw;

  // Path relatif dari Storage::url() -> tambahkan alamat backend
  const origin = new URL(apiClient.defaults.baseURL, window.location.origin).origin;
  return `${origin}${raw.startsWith('/') ? '' : '/'}${raw}`;
}