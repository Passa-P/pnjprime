export function generateSku() {
  return `SKU-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function generateRoomCode() {
  return `ROOM-${Math.floor(1000 + Math.random() * 9000)}`;
}