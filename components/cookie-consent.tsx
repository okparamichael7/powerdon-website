"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/lib/i18n/useTranslation";
import {
  GA_MEASUREMENT_ID,
  OPEN_COOKIE_SETTINGS_EVENT,
  disableGoogleAnalytics,
  getStoredConsent,
  initGoogleAnalytics,
  isAnalyticsHost,
  storeConsent,
  type ConsentChoice,
} from "@/lib/consent";

/**
 * Cookie banner + Google Analytics loader.
 *
 * - Nothing from Google loads until the visitor clicks "Accept".
 * - "Reject" is shown with the same size and prominence as "Accept".
 * - The choice is remembered for 12 months and can be changed at any time
 *   through the "Cookie settings" link in the footer.
 */
export function CookieConsent() {
  const { href, namespace } = useTranslation();
  const copy = namespace("common").cookieBanner;

  const [consent, setConsent] = useState<ConsentChoice | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    setConsent(stored);
    if (stored === "granted") {
      initGoogleAnalytics();
    } else if (stored === null) {
      setIsOpen(true);
    }

    const reopen = () => setIsOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
  }, []);

  const choose = useCallback((choice: ConsentChoice) => {
    storeConsent(choice);
    setConsent(choice);
    setIsOpen(false);
    if (choice === "granted") {
      initGoogleAnalytics();
    } else {
      disableGoogleAnalytics();
    }
  }, []);

  const loadGoogleAnalytics = consent === "granted" && isAnalyticsHost();

  return (
    <>
      {loadGoogleAnalytics && (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-banner-title"
          aria-describedby="cookie-banner-description"
          className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-lg rounded-lg border border-gray-200 bg-white p-5 text-left text-gray-900 shadow-xl sm:left-6 sm:right-auto sm:mx-0"
        >
          <p id="cookie-banner-title" className="text-sm font-medium">
            {copy.title}
          </p>
          <p
            id="cookie-banner-description"
            className="mt-2 text-xs leading-relaxed text-gray-600"
          >
            {copy.description}{" "}
            <Link
              href={href("/privacy")}
              className="underline underline-offset-2 hover:text-gray-900"
            >
              {copy.privacyLink}
            </Link>
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => choose("denied")}
              className="border-gray-900 font-normal"
            >
              {copy.reject}
            </Button>
            <Button
              type="button"
              onClick={() => choose("granted")}
              className="bg-black font-normal text-white hover:bg-gray-800"
            >
              {copy.accept}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
