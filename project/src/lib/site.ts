export const COMPANY = {
  name: "Mala Traders",
  tagline: "Textile Machinery & Engineering",
  established: 2012,
  phone1: "+91 97880 89300",
  phone2: "+91 97872 38723",
  email: "malaknittraders@gmail.com",
  whatsapp: "919788089300",
  address: "#547, Near ICICI Bank, Palladam Road, TKT Bunk, Tiruppur - 641604, Tamil Nadu, India",
  hours: "Monday – Saturday, 9:00 AM – 8:00 PM IST",
  mapsEmbed:
    "https://www.google.com/maps?q=Palladam%20Road%20TKT%20Bunk%2C%20Tiruppur%2C%20Tamil%20Nadu%2C%20India&output=embed",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=Palladam+Road+TKT+Bunk,+Tiruppur,+Tamil+Nadu,+India",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Machinery", href: "#machinery" },
  { label: "Why Mala Traders", href: "#why" },
  { label: "Global Presence", href: "#global" },
  { label: "Contact", href: "#contact" },
];

export function whatsappLink(message: string): string {
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function whatsappEnquiryLink(productName?: string): string {
  const msg = productName
    ? `Hello Mala Traders, I would like to enquire about the ${productName}. Could you share availability and pricing details?`
    : "Hello Mala Traders, I would like to discuss a machinery enquiry with your team.";
  return whatsappLink(msg);
}
