export const siteConfig = {
  name: "Lunar Jewellers",
  legalName: "Lunar Jewellers Private Limited",
  shortName: "Lunar",
  tagline: "Modern Jewellery Business Starts Here.",
  description:
    "Lunar Jewellers is a B2B jewellery catalogue platform connecting jewellery retailers, wholesalers, distributors and manufacturers through a single digital application.",
  url: "https://www.lunarjewellers.com",
  email: {
    support: "lunarjewellers@gmail.com",
    sales: "lunarjewellers@gmail.com",
    privacy: "lunarjewellers@gmail.com",
  },
  phone: "+91 94451 75725",
  whatsapp: "+91 94451 75725",
  address: {
    line1: "First Floor, Shop C-1, No. 73, Bhairav Towers",
    line2: "Netaji Subhash Chandra Bose Road, Sowcarpet",
    city: "Chennai",
    state: "Tamil Nadu",
    zip: "600079",
    country: "India",
  },
  hours: "Monday – Saturday, 9:30 AM – 7:00 PM IST",
  social: {
    instagram: "https://instagram.com/lunarjewellers",
    linkedin: "https://linkedin.com/company/lunarjewellers",
    twitter: "https://twitter.com/lunarjewellers",
    facebook: "https://facebook.com/lunarjewellers",
    youtube: "https://youtube.com/@lunarjewellers",
  },
  app: {
    androidUrl: "https://play.google.com/store/apps/details?id=com.lunarjewellers.app",
    iosUrl: "#",
    iosAvailable: false,
  },
  founded: "2021",
} as const;

export type SiteConfig = typeof siteConfig;
