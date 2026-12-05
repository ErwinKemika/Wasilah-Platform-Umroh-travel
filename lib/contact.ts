// Nomor WhatsApp CS (masih contoh).
export const WHATSAPP_NUMBER = "628110000000";

export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
