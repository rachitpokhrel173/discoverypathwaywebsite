/** Google Tag Manager container for discoverypathway.edu.np. GA4 is configured inside it. */
export const GTM_ID = "GTM-MWX4P4JR";

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Push a custom event to the dataLayer, e.g. trackEvent("whatsapp_click", { page: "/" }).
 * In Tag Manager, use a "Custom Event" trigger with the same event name to forward it to GA4.
 * Safe anywhere on the client; does nothing during server rendering.
 */
export function trackEvent(name: string, params: EventParams = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...params });
}
