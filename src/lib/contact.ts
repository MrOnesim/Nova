/** Contact unique — WhatsApp / téléphone affiché partout sur le site. */
export const PHONE_E164 = "+347420084822";
export const PHONE_DIGITS = "347420084822";
export const PHONE_DISPLAY = "+34 742 008 4822";
export const EMAIL = "contacto@pretnova.es";
export const DPO_EMAIL = "privacidad@pretnova.es";
export const CLAIMS_EMAIL = "reclamaciones@pretnova.es";
export const ADDRESS = "Zaragoza, España";
export const SITE_HOST = "pretnova.es";
export const HOURS_ES = "Lun–sáb, 9:00–19:00";
export const HOURS_FR = "Lun–sam, 9h–19h";

export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${PHONE_DIGITS}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

export const WHATSAPP_GREETING =
  "Hola, me gustaría información sobre un préstamo Prêt Nova. No enviaré documentos de identidad por este chat.";

export const telHref = `tel:${PHONE_E164}`;
