export const WHATSAPP_NUMBER = "919990343478";

export function whatsappOrderUrl(productName: string, price: string) {
  const message =
    `Hello CREWS,%0A%0AI would like to order:%0A%0A` +
    `Product: ${encodeURIComponent(productName)}%0A` +
    `Price: ${encodeURIComponent(price)}%0A%0A` +
    `Please share availability and size details.%0A%0AThank you.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

export const WHATSAPP_GENERIC = `https://wa.me/${WHATSAPP_NUMBER}`;