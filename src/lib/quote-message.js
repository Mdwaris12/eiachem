import { quoteConfig } from "@/config/quote";
import { siteConfig } from "@/config/site";
import { formatPrice } from "./format";

function describePrice(item) {
  if (item.price !== null && item.price !== undefined) return `${formatPrice(item.price)} each`;

  const range = item.priceRange;
  if (range && range.min !== null && range.max !== null) {
    return range.min === range.max
      ? formatPrice(range.min)
      : `${formatPrice(range.min)} - ${formatPrice(range.max)}`;
  }

  return "";
}

/**
 * Builds the WhatsApp message text. WhatsApp shows *text* as bold
 * and _text_ as italic.
 */
export function buildQuoteMessage({ items, customer }) {
  const { message, fields } = quoteConfig;
  const lines = [`*${message.title}*`, message.intro, "", `*${message.customerHeading}*`];

  fields.forEach((field) => {
    const value = String(customer[field.name] || "").trim();
    if (value) lines.push(`${field.label}: ${value}`);
  });

  lines.push("", `*${message.itemsHeading} (${items.length})*`);

  items.forEach((item, index) => {
    lines.push("", `${index + 1}. *${item.name}*`);
    if (item.casNumber) lines.push(`   CAS No: ${item.casNumber}`);
    if (item.sku) lines.push(`   Product No: ${item.sku}`);

    item.attributeOptions.forEach((attribute) => {
      lines.push(`   ${attribute.name}: ${item.selected[attribute.name] || message.toBeConfirmed}`);
    });

    lines.push(`   Quantity: ${item.quantity}`);

    const price = describePrice(item);
    if (price) lines.push(`   Listed Price: ${price}`);

    lines.push(`   Link: ${new URL(item.path, siteConfig.url).toString()}`);
  });

  lines.push("", `_${message.footer}_`);

  return lines.join("\n");
}

/**
 * Checks the customer form against the field settings in quoteConfig.
 * Returns an object of field name to error message (empty when valid).
 */
export function validateCustomer(values) {
  const errors = {};

  quoteConfig.fields.forEach((field) => {
    const value = String(values[field.name] || "").trim();

    if (field.required && !value) {
      errors[field.name] = `Please enter your ${field.label.toLowerCase()}.`;
      return;
    }

    if (!value) return;

    if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errors[field.name] = "Please enter a valid email address.";
    }

    if (field.type === "tel") {
      const digits = value.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) {
        errors[field.name] = "Please enter a valid contact number.";
      }
    }
  });

  return errors;
}