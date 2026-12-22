/**
 * Central site configuration.
 *
 * Every contact detail, WhatsApp number and business detail used across the
 * website is read from this file. Change a value here and it updates the
 * header, footer, contact page, quote popup and structured data everywhere.
 */

export const siteConfig = {
  name: "Eiachem",
  legalName: "Eiachem",
  tagline: "Laboratory & Industrial Chemicals",
  shortTagline: "Chemicals & Reagents",
  description:
    "Lab and industrial chemicals from known brands in AR, LR, GR and HPLC grades. Search by name or CAS number, check pack sizes and prices, and send your quote request on WhatsApp.",
  footerAbout:
    "Lab reagents, solvents, acids and salts for pharma QC labs, research centres, colleges and industries. Send us your list and we will get back with prices.",
  topBarMessage: "Lab & industrial chemicals. Quotes on WhatsApp, no sign-up.",

  url: process.env.NEXT_PUBLIC_SITE_URL || "https://eiachem.com",
  locale: "en_IN",
  logo: "/images/logo.jpg",
  ogImage: "/images/og-default.jpg",
  themeColor: "#0e1f17",

  keywords: [
    "laboratory chemicals",
    "lab chemicals supplier",
    "AR grade chemicals",
    "LR grade chemicals",
    "HPLC solvents",
    "analytical reagents",
    "industrial chemicals",
    "chemical dealer",
  ],

  contact: {
    phones: [
      { label: "Sales", number: "+91 9315823468" },
      { label: "Support", number: "+91 9871021104" },
    ],
    emails: [
      { label: "Sales", address: "info@app.eiachem.com" },
      { label: "Info", address: "info@app.eiachem.com" },
    ],
    address: {
      street: "RZ-3290/37",
      locality: "Tughlakabad Extension",
      city: "New Delhi",
      region: "Delhi",
      postalCode: "110019",
      countryCode: "IN",
      countryName: "India",
    },
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Tughlakabad,+New+Delhi,+Delhi,+India&t=&z=14&ie=UTF8&iwloc=&output=embed",
    mapLink: "https://google.com",
    hoursText: "Mon - Sat: 10:00 AM - 7:00 PM",
    openingHours: [
      {
        days: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "19:00",
      },
    ],
  },

  /**
   * WhatsApp numbers shown in the quote popup.
   **/
  whatsapp: {
    numbers: [
      { id: "sales-1", label: "Sales Executive 1", number: "+919315823468" },
      { id: "sales-2", label: "Sales Executive 2", number: "+91 9871021104" },
    ],
    greeting: "Hi, I would like to know more about your chemicals.",
  },

  business: {
    gstin: "07ABEPW4629C1ZM",
    foundedYear: null,
  },

  /** Developer credit.*/
  developer: {
    name: "Anwar Ali",
    url: "https://anwarali.netlify.app/",
  },

  /** Leave a value empty to hide that link. */
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
    x: "",
  },
};
