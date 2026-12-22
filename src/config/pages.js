/**
 * Text content for the About, Quality, Contact and FAQ pages.
 */

export const aboutPage = {
  eyebrow: "About Us",
  title: "Chemical supply, kept simple",
  intro:
    "Eiachem supplies laboratory and industrial chemicals to labs, colleges and companies. Most of the people we work with are lab in-charges and purchase teams who need the right grade at a fair price, without a long back-and-forth.",
  story: [
    "Buying chemicals for a lab usually starts with a list of twenty items. Then come the calls to compare grades, pack sizes and rates from three different suppliers, and somewhere in between, one item always gets missed.",
    "This website is our way of cutting that down. Every product shows its CAS number, formula, grade and pack size, so you know exactly what you are asking for. When your list is ready, it reaches us in one WhatsApp message and we reply with a quotation.",
    "We work with established manufacturers and supply products in their original packing. If a chemical you need is not listed here, ask anyway. There is a good chance we can arrange it.",
  ],
  values: [
    {
      icon: "flask",
      title: "Original products",
      text: "Sealed packs from the manufacturer, with the batch number and expiry date on the label.",
    },
    {
      icon: "clipboard",
      title: "Clear details",
      text: "CAS number, formula, grade and safety information are listed upfront. No guesswork.",
    },
    {
      icon: "chat",
      title: "Quick replies",
      text: "Requests come to us on WhatsApp, so you are not left waiting on an email inbox.",
    },
  ],
};

export const qualityPage = {
  eyebrow: "Quality",
  title: "Quality & Certifications",
  intro:
    "A chemical is only useful if it is exactly what the label says. This is how we handle the products we supply.",
  commitments: [
    "We source from established manufacturers and their distributors",
    "Products go out in the original, sealed packing",
    "Every pack carries a batch number and expiry date",
    "SDS and COA are available on request",
    "Chemicals are stored as the manufacturer recommends",
    "Hazardous items are packed and labelled for safe transport",
  ],
  // Add more certificates here. Set `file` to a PDF or image path in /public
  // to show a "View certificate" link.
  certificates: [
    {
      name: "GST Registration",
      issuer: "Government of India",
      description: "Eiachem is registered under GST, and a tax invoice is issued with every order.",
      file: null,
    },
  ],
};

export const contactPage = {
  eyebrow: "Contact",
  title: "Get in touch",
  intro:
    "Have a question about a product, a bulk requirement or a document? Leave a message here and it will open in WhatsApp, ready to send.",
  formTitle: "Send us a message",
  formNote: "This opens WhatsApp with your message already filled in.",
};

export const faqs = [
  {
    question: "How do I get a price?",
    answer:
      "Prices are shown on each product page. For a formal quotation, tap Get Quote on a product, or add a few products to your quote list and send them together. Your request opens in WhatsApp with all the details filled in.",
  },
  {
    question: "Do I need to create an account?",
    answer: "No. You can browse, make a quote list and send it without signing up for anything.",
  },
  {
    question: "Can I search by CAS number or formula?",
    answer:
      "Yes. The search box takes product names, CAS numbers (with or without dashes), our product numbers and formulas such as H2SO4 or C2H6O. Small spelling mistakes are fine too.",
  },
  {
    question: "Which grades are available?",
    answer:
      "It depends on the product. Most common chemicals come in AR and LR grade, and many are also available in GR, HPLC or ACS grade. The grades and pack sizes for each product are listed on its page.",
  },
  {
    question: "Where can I find the SDS or COA?",
    answer:
      "Safety data sheets we have uploaded are on the product page and in the SDS Library. If you need a COA, or an SDS that is not listed, mention it in your quote request and we will send it.",
  },
  {
    question: "Can you supply a chemical that is not on the website?",
    answer:
      "Often, yes. Search for it first, and if nothing comes up, use the Ask on WhatsApp button on the results page. Send the name or CAS number and we will check.",
  },
  {
    question: "Do you supply colleges and research labs?",
    answer:
      "Yes. Colleges, universities and research labs are a big part of who we supply. Send your full requirement list as one quote request and mention if you need a purchase order format.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "It depends on your location, the quantity and whether the item is in stock. The expected dispatch time is mentioned in the quotation. Flammable and corrosive products are shipped as per transport rules, so a few of them can take a little longer.",
  },
  {
    question: "How do I pay?",
    answer:
      "Payment details are shared along with the quotation. If your college or company needs a purchase order or credit terms, mention it in your request and we will work it out with you.",
  },
];

export const legalConfig = {
  lastUpdated: "10 December 2026",
  jurisdiction: "the city where Eiachem's registered office is located",
};