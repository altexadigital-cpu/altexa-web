// Datos de contacto de ALTEXA. Cambia aquí un valor y se actualiza en toda la página.
export const CONTACT = {
  whatsappNumber: '527228028393',
  whatsappLabel: '722 802 8393',
  instagramUrl: 'https://www.instagram.com/altexa.digital/',
  instagramLabel: '@altexa.digital',
  tiktokUrl: 'https://www.tiktok.com/@altexa.digital',
  tiktokLabel: '@ALTEXA.DIGITAL',
}

export const whatsappUrl = (text = '') =>
  `https://wa.me/${CONTACT.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`
