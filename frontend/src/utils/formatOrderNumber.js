export default function formatOrderNumber(id, createdAt) {
  if (!id) return '-';
  const year = createdAt ? new Date(createdAt).getFullYear() : new Date().getFullYear();
  return `BRG-${year}-${String(id).padStart(6, '0')}`;
}