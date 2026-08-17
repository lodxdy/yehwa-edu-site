export const siteConfig = {
  name: "YEAWA",
  tagline: "Bhutan's trusted guide to studying abroad",
  description:
    "YEAWA Pathways is a Thimphu-based education consultancy helping Bhutanese students find the right university abroad — from shortlisting and applications to visas and pre-departure briefing.",
  url: "https://www.drukpathways.b",
  email: "lods.dxdy@gmail.com",
  phoneDisplay: "+975 175 490 30 ",
  // Digits only, country code first, no + or spaces — required by the wa.me deep link format.
  whatsappNumber: "97517549030",
  address: {
    line1: "Chubachu, Norzin Lam",
    line2: "Thimphu, Bhutan",
  },
  hours: "Sun–Fri, 9:00–17:00 (Bhutan Time)",
  social: {
    facebook: "https://facebook.com/YEWA",
    instagram: "https://instagram.com/lods.dxdy",
    linkedin: "https://linkedin.com/loday",
  },
};

export function buildWhatsAppLink(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
