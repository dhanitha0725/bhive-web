// Analytics helpers for Plausible

declare global {
  interface Window {
    plausible?: (
      eventName: string,
      options?: { props?: Record<string, string | number | boolean> }
    ) => void;
  }
}

export function trackEvent(
  name: string,
  props?: Record<string, string | number | boolean>
) {
  if (typeof window !== "undefined" && typeof window.plausible === "function") {
    try {
      window.plausible(name, props ? { props } : undefined);
    } catch (e) {
      console.warn("[Analytics error]:", e);
    }
  }
}

export function trackCtaClick(location: string) {
  trackEvent("cta_click", { location });
}

export function trackWhatsAppClick(location: string) {
  trackEvent("whatsapp_click", { location });
}
