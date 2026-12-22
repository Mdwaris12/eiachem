/**
 * Sends an event to Google Analytics 4 and Microsoft Clarity when they are
 * loaded. Safe to call anywhere: it does nothing on the server or when
 * analytics is not set up yet.
 */
export function trackEvent(name, params = {}) {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }

  if (typeof window.clarity === "function") {
    window.clarity("event", name);
  }
}