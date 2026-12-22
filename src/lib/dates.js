const postDateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

/**
 * Formats a date as "8 Dec 2026". Returns an empty string for invalid dates.
 */
export function formatPostDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : postDateFormatter.format(date);
}