/** Contact unique — WhatsApp / téléphone affiché partout sur le site. */
export const PHONE_E164 = "+347420084822";
export const PHONE_DIGITS = "347420084822";
export const PHONE_DISPLAY = "+34 742 008 4822";
export const EMAIL = "bonjour@pretnova.example";

export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${PHONE_DIGITS}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

export const telHref = `tel:${PHONE_E164}`;
