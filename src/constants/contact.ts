/** Display-only (not used as tel or mailto links) */
export const CONTACT_PHONE_DISPLAY = '+971 52 569 0062'

export const CONTACT_ADDRESS = 'Single Business Tower, Sheikh Zayed Road, Dubai, UAE'

/** WhatsApp number in international format, digits only (used for wa.me links) */
export const WHATSAPP_NUMBER = '971555845567'
export const WHATSAPP_DISPLAY = '+971 55 584 5567'

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
