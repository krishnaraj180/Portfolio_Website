export const contactConfig = {
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};
export function getWhatsAppUrl(message) { return contactConfig.whatsappNumber ? `https://wa.me/${contactConfig.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(message)}` : ""; }
