export const maskString = (str, visibleStart = 4, visibleEnd = 4) => {
  if (!str) return '-';
  if (str.length <= visibleStart + visibleEnd) return str; // Jika terlalu pendek, tampilkan apa adanya
  
  const start = str.slice(0, visibleStart);
  const end = str.slice(-visibleEnd);
  const masked = '*'.repeat(str.length - visibleStart - visibleEnd);
  
  return `${start}${masked}${end}`;
};