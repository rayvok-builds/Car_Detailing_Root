export function buildTelHref(phoneRaw: string): string {
  const cleaned = phoneRaw.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}

export function buildWhatsAppHref(whatsappNumber: string, message: string): string {
  const digitsOnly = whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}
