/**
 * Home page content. Change any text here and the home page updates.
 * Product, category and brand counts are calculated from WooCommerce.
 */

export const homeConfig = {
  hero: {
    eyebrow: "Laboratory & Industrial Chemicals",
    titleStart: "Reagents, solvents and acids,",
    titleHighlight: "quoted on WhatsApp.",
    description:
      "Look up any chemical by name, CAS number or formula. Pick the grade and pack size, add it to your list and send the whole list to us in one go. No account needed.",
    primaryAction: { label: "Browse Chemicals", href: "/products" },
    secondaryAction: { label: "Contact Us", href: "/contact" },
    // Extra stat shown after the live product, category and brand counts.
    extraStat: { value: "24×7", label: "Online quote requests" },
  },

  brands: {
    eyebrow: "Brands we supply",
  },

  categories: {
    eyebrow: "Categories",
    title: "Find it by category",
    description:
      "Acids, solvents, salts, indicators, buffers and the rest. Most products come in more than one grade and pack size.",
  },

  featured: {
    eyebrow: "Featured",
    title: "From our catalog",
    description: "A few products to start with. Use the search or the categories above to see everything.",
    count: 8,
  },

  served: {
    eyebrow: "Who we supply",
    title: "Labs, colleges and industries",
  },

  features: {
    eyebrow: "Why order from us",
    title: "Small things that make ordering easier",
    items: [
      {
        icon: "flask",
        title: "Known brands",
        text: "Products from established manufacturers, supplied in their original sealed packing.",
      },
      {
        icon: "receipt",
        title: "Grades and pack sizes",
        text: "500 ml of AR grade for a test, or 25 litres of LR for the plant. Ask for either.",
      },
      {
        icon: "clipboard",
        title: "SDS and COA",
        text: "Safety data sheets are on product pages where available. Ask for the COA with your order.",
      },
      {
        icon: "chat",
        title: "One message, whole list",
        text: "Add ten items or fifty. They reach us together in a single WhatsApp message.",
      },
    ],
  },

  steps: {
    eyebrow: "How ordering works",
    title: "Three steps, no account",
    items: [
      { title: "Search", text: "Type the product name, CAS number, formula or our product number." },
      { title: "Build your list", text: "Choose the grade and pack size, set the quantity and keep adding." },
      { title: "Send it on WhatsApp", text: "Fill in your details once. We get back to you with prices and availability." },
    ],
  },

  cta: {
    title: "Didn't find what you need?",
    text: "Not everything we supply is listed here yet. Send us the name or CAS number and we'll check for you.",
    whatsAppLabel: "Ask on WhatsApp",
    contactLabel: "Contact Us",
  },
};