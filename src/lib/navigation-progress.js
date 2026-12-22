/**
 * Lets any component start the top loading bar, for example before a
 * router.push() call from a filter or sort dropdown.
 */
export const NAVIGATION_START_EVENT = "eiachem:navigation-start";

export function startNavigationProgress() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(NAVIGATION_START_EVENT));
  }
}