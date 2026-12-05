import { track } from "@vercel/analytics";
import { sendGAEvent } from "@/lib/consent";

/**
 * Analytics Utilities
 * Using Vercel Analytics for web analytics. Custom events are also sent to
 * Google Analytics 4 when the visitor has accepted analytics cookies.
 *
 * Vercel Analytics automatically tracks:
 * - Page views
 * - Web Vitals (LCP, FID, CLS)
 * - Performance metrics
 *
 * Use this file for custom event tracking
 */

/**
 * Track a custom event
 *
 * @param name - Event name
 * @param properties - Optional event properties
 *
 * @example
 * trackEvent("button_click", { button: "reserve_station_cta" });
 * trackEvent("form_submit", { form: "contact_form" });
 */
export function trackEvent(
  name: string,
  properties?: Record<string, string | number | boolean>,
) {
  // Only track in browser environment
  if (typeof window === "undefined") {
    return;
  }

  try {
    track(name, properties);
    // GA4 counts page views itself, and conversions go to GA4 as
    // "generate_lead" (see trackConversion), so skip those two here.
    if (name !== "page_view" && name !== "conversion") {
      sendGAEvent(name, properties);
    }
  } catch (error) {
    // Silently fail in production, but log in development
    if (process.env.NODE_ENV === "development") {
      console.warn("Analytics tracking error:", error);
    }
  }
}

/**
 * Track form submission
 */
export function trackFormSubmit(formName: string) {
  trackEvent("form_submit", { form: formName });
}

/**
 * Track button click
 */
export function trackButtonClick(buttonName: string) {
  trackEvent("button_click", { button: buttonName });
}

/**
 * Track video play
 */
export function trackVideoPlay(videoName: string) {
  trackEvent("video_play", { video: videoName });
}

/**
 * Track conversion/lead
 */
export function trackConversion(conversionType: string, value?: number) {
  trackEvent("conversion", {
    type: conversionType,
    ...(value !== undefined && { value }),
  });

  // GA4 recommended lead event. Mark "generate_lead" as a key event in
  // GA4 (Admin → Events) to count form submissions as conversions.
  if (typeof window === "undefined") return;
  try {
    sendGAEvent("generate_lead", {
      form_type: conversionType,
      page_path: window.location.pathname,
    });
  } catch {
    // Never block the form flow on analytics.
  }
}

/**
 * Track page view (usually automatic, but can be used for SPA navigation)
 */
export function trackPageView(path: string) {
  trackEvent("page_view", { path });
}
