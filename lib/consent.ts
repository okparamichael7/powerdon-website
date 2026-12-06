/**
 * Cookie consent + Google Analytics 4 loader.
 *
 * GA4 is only initialised and loaded after the visitor explicitly accepts
 * analytics cookies ("basic" Consent Mode v2: nothing is sent to Google
 * before consent). Advertising signals are always denied — the site runs
 * no ads.
 *
 * GA4 is also limited to the production hostnames, so local development,
 * Vercel preview deployments and *.vercel.app URLs never pollute the data.
 *
 * Internal traffic: open any page once with `?pd_internal=1` on a device to
 * tag all of its GA4 hits with `traffic_type=internal` (GA4's built-in
 * "Internal Traffic" data filter excludes these once it is set to Active).
 * `?pd_internal=0` removes the tag again.
 */

export const GA_MEASUREMENT_ID = "G-Y85E456VL6";

export type ConsentChoice = "granted" | "denied";

const STORAGE_KEY = "powerdon_cookie_consent";
const INTERNAL_KEY = "powerdon_internal_traffic";
const CONSENT_VERSION = 1;
// Ask again after 12 months.
const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export const OPEN_COOKIE_SETTINGS_EVENT = "powerdon:open-cookie-settings";

const ANALYTICS_HOSTS = new Set(["powerdon.nl", "www.powerdon.nl"]);

type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFn;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

export function isAnalyticsHost(): boolean {
  if (typeof window === "undefined") return false;
  return ANALYTICS_HOSTS.has(window.location.hostname);
}

export function getStoredConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      v?: number;
      choice?: ConsentChoice;
      ts?: number;
    };
    if (
      parsed.v !== CONSENT_VERSION ||
      (parsed.choice !== "granted" && parsed.choice !== "denied") ||
      typeof parsed.ts !== "number" ||
      Date.now() - parsed.ts > CONSENT_MAX_AGE_MS
    ) {
      return null;
    }
    return parsed.choice;
  } catch {
    return null;
  }
}

export function storeConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ v: CONSENT_VERSION, choice, ts: Date.now() }),
    );
  } catch {
    // Storage unavailable (private mode etc.) — banner simply shows again.
  }
}

function isInternalDevice(): boolean {
  try {
    const flag = new URLSearchParams(window.location.search).get("pd_internal");
    if (flag === "1") window.localStorage.setItem(INTERNAL_KEY, "1");
    if (flag === "0") window.localStorage.removeItem(INTERNAL_KEY);
    return window.localStorage.getItem(INTERNAL_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Creates the gtag queue with consent already granted for analytics.
 * Must only be called after the visitor accepted analytics cookies.
 */
export function initGoogleAnalytics(): void {
  if (typeof window === "undefined" || !isAnalyticsHost()) return;

  window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;

  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", { analytics_storage: "granted" });
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the Arguments object, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };

  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  window.gtag("js", new Date());
  window.gtag(
    "config",
    GA_MEASUREMENT_ID,
    isInternalDevice() ? { traffic_type: "internal" } : {},
  );
}

/** Stops GA4 and removes its first-party cookies after consent is withdrawn. */
export function disableGoogleAnalytics(): void {
  if (typeof window === "undefined") return;

  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", { analytics_storage: "denied" });
  }

  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0]?.trim();
    if (!name || !name.startsWith("_ga")) return;
    domains.forEach((domain) => {
      document.cookie = `${name}=; Max-Age=0; path=/${
        domain ? `; domain=${domain}` : ""
      }`;
    });
  });
}

/** Sends a GA4 event if analytics is active; no-op otherwise. */
export function sendGAEvent(
  name: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  if (window[`ga-disable-${GA_MEASUREMENT_ID}`]) return;
  window.gtag("event", name, params ?? {});
}

export function openCookieSettings(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
}
