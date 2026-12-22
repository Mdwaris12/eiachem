/**
 * Helpers that turn values from the site config into usable links and text.
 */

export function toTelHref(number) {
  return `tel:${String(number).replace(/[^\d+]/g, "")}`;
}

export function toMailHref(address, subject) {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${address}${query}`;
}

export function toWhatsAppUrl(number, message = "") {
  const digits = String(number).replace(/\D/g, "");
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${query}`;
}

export function formatAddress(address) {
  if (!address) return "";

  const cityLine = [address.city, address.postalCode].filter(Boolean).join(" - ");

  return [address.street, address.locality, cityLine, address.region, address.countryName]
    .filter(Boolean)
    .join(", ");
}
