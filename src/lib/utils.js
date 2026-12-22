/**
 * Joins class names and skips empty values.
 */
export function cn(...classNames) {
  return classNames.filter(Boolean).join(" ");
}

/**
 * Returns true when the current path matches a navigation link.
 * The home link only matches the home page itself.
 */
export function isActivePath(pathname, href) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
