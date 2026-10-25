export function generateSku() {
  return `PRD-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function generateRuanganCode() {
  return `ROOM-${Math.floor(1000 + Math.random() * 9000)}`;
}