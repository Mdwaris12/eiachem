/**
 * Quote system configuration.
 *
 * Controls the customer form shown before a quote is sent, which fields are
 * required, and the wording of the WhatsApp message.
 */

export const quoteConfig = {
  storageKey: "eiachem-quote-list",
  customerStorageKey: "eiachem-quote-customer",
  maxItems: 50,
  maxQuantity: 999,

  fields: [
    {
      name: "name",
      label: "Full Name",
      type: "text",
      required: true,
      autoComplete: "name",
      placeholder: "Your full name",
    },
    {
      name: "organization",
      label: "Company / College / University",
      type: "text",
      required: true,
      autoComplete: "organization",
      placeholder: "Organisation name",
    },
    {
      name: "phone",
      label: "Contact Number",
      type: "tel",
      required: true,
      autoComplete: "tel",
      placeholder: "+91 98765 43210",
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      required: true,
      autoComplete: "email",
      placeholder: "you@company.com",
    },
    {
      name: "address",
      label: "Delivery Address",
      type: "textarea",
      required: true,
      autoComplete: "street-address",
      placeholder: "Street, city, state and PIN code",
    },
  ],

  message: {
    title: "Quote Request",
    intro: "Hello, please send me a quotation for the items below.",
    customerHeading: "Customer Details",
    itemsHeading: "Requested Items",
    toBeConfirmed: "To be confirmed",
    footer: "Sent from the Eiachem website",
  },

  labels: {
    addToQuote: "Add to Quote",
    addedToQuote: "Added",
    getQuote: "Get Quote",
    addToQuoteList: "Add to Quote List",
    viewDetails: "View Details",
    quoteList: "Quote List",
    requestQuote: "Request Quote",
    continue: "Continue",
    sendQuote: "Send on WhatsApp",
    chooseNumber: "Choose a WhatsApp number",
    chooseNumberHint: "Pick a number. Your request will open in WhatsApp, ready to send.",
    emptyList: "Your quote list is empty.",
    emptyListHint: "Add products from the catalog and send them to us together in one request.",
    clearList: "Clear list",
    viewFullList: "View full list",
    privacyNote: "These details stay in your browser only, so you do not have to type them again next time.",
    sentTitle: "WhatsApp is ready",
    sentText: "WhatsApp has opened with your request. Just tap send and we will take it from there.",
    openAgain: "Open WhatsApp again",
    actionNote: "No sign-up. Your request reaches us on WhatsApp.",
  },
};