import { Metadata } from "next";
import {
  defaultLocale,
  getOpenGraphLocale,
  localizePath,
  locales,
  type Locale,
} from "@/lib/i18n/config";

/**
 * SEO Configuration and Utilities
 * Centralized SEO management for PowerDon website
 */

// Base URL. www.powerdon.nl is the primary domain on Vercel (powerdon.nl
// redirects to it), so canonical URLs, hreflang and the sitemap must use www.
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.powerdon.nl"
).replace(/\/$/, "");

export const siteConfig = {
  name: "PowerDon",
  url: SITE_URL,
  // 1200x630 social preview image
  ogImage: "/images/og-powerdon.png",
  links: {
    linkedin: "https://www.linkedin.com/company/powerdon/",
    instagram: "https://www.instagram.com/powerdon.nl/",
  },
  contact: {
    email: "support@powerdon.nl",
    // E.164 format, as search engines expect in structured data
    phone: "+31613071536",
    address: {
      street: "Luzacstraat 7A01",
      city: "Rotterdam",
      postalCode: "3038 VT",
      country: "Netherlands",
    },
  },
  organization: {
    name: "PowerDon B.V.",
    legalName: "PowerDon B.V.",
    url: SITE_URL,
    logo: `${SITE_URL}/images/powerdon-logo-black.png`,
    foundingDate: "2024",
    // Only profiles that actually belong to PowerDon
    sameAs: [
      "https://www.linkedin.com/company/powerdon/",
      "https://www.instagram.com/powerdon.nl/",
    ],
  },
  // Countries where PowerDon operates (ISO 3166-1)
  areaServed: ["NL", "BE"],
  knowsAbout: [
    "Power bank rental stations",
    "Phone charging at festivals and events",
    "Event advertising on LED screens",
    "Digital signage at events",
    "Revenue share for event organizers",
  ],
};

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/**
 * Generate metadata for pages
 */
export function generateMetadata({
  locale = defaultLocale,
  title,
  description,
  keywords,
  image,
  path = "",
  noindex = false,
  nofollow = false,
  type = "website",
}: {
  locale?: Locale;
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  path?: string;
  noindex?: boolean;
  nofollow?: boolean;
  type?: "website" | "article";
}): Metadata {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
  const pageDescription = description || "";
  const pageImage = image || `${siteConfig.url}${siteConfig.ogImage}`;
  const pagePath = localizePath(path || "/", locale);
  const canonicalPath = locale === defaultLocale ? path || "/" : pagePath;
  const pageUrl = `${siteConfig.url}${canonicalPath === "/" ? "" : canonicalPath}`;

  const robots = {
    index: !noindex,
    follow: !nofollow,
    googleBot: {
      index: !noindex,
      follow: !nofollow,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  };

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: keywords?.join(", "),
    authors: [{ name: siteConfig.organization.name }],
    creator: siteConfig.organization.name,
    publisher: siteConfig.organization.name,
    robots: robots as Metadata["robots"],
    openGraph: {
      type,
      locale: getOpenGraphLocale(locale),
      alternateLocale: locales
        .filter((value) => value !== locale)
        .map((value) => getOpenGraphLocale(value)),
      url: pageUrl,
      title: pageTitle,
      description: pageDescription,
      siteName: siteConfig.name,
      images: [
        {
          url: pageImage,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [pageImage],
    },
    alternates: {
      canonical: pageUrl,
      languages: {
        ...Object.fromEntries(
          locales.map((value) => {
            const localized = localizePath(path || "/", value);
            const url = `${siteConfig.url}${localized === "/" ? "" : localized}`;
            return [value, url];
          }),
        ),
        "x-default": `${siteConfig.url}${
          localizePath(path || "/", defaultLocale) === "/"
            ? ""
            : localizePath(path || "/", defaultLocale)
        }`,
      },
    },
    metadataBase: new URL(siteConfig.url),
    verification: {
      // Add verification codes when available
      // google: "your-google-verification-code",
      // yandex: "your-yandex-verification-code",
      // bing: "your-bing-verification-code",
    },
  };
}

/**
 * Generate structured data (JSON-LD) for Organization
 */
export function getOrganizationSchema(description?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    alternateName: "Powerdon",
    legalName: siteConfig.organization.legalName,
    ...(description ? { description } : {}),
    knowsAbout: siteConfig.knowsAbout,
    areaServed: siteConfig.areaServed,
    url: siteConfig.organization.url,
    logo: siteConfig.organization.logo,
    foundingDate: siteConfig.organization.foundingDate,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.contact.phone,
      contactType: "customer service",
      email: siteConfig.contact.email,
      areaServed: siteConfig.areaServed,
      availableLanguage: ["en", "nl"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address.street,
      addressLocality: siteConfig.contact.address.city,
      postalCode: siteConfig.contact.address.postalCode,
      addressCountry: siteConfig.contact.address.country,
    },
    sameAs: siteConfig.organization.sameAs,
  };
}

/**
 * Generate structured data for LocalBusiness
 */
export function getLocalBusinessSchema(description?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: siteConfig.name,
    ...(description ? { description } : {}),
    image: `${SITE_URL}${siteConfig.ogImage}`,
    logo: siteConfig.organization.logo,
    parentOrganization: { "@id": ORGANIZATION_ID },
    sameAs: siteConfig.organization.sameAs,
    url: siteConfig.url,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address.street,
      addressLocality: siteConfig.contact.address.city,
      postalCode: siteConfig.contact.address.postalCode,
      addressCountry: siteConfig.contact.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "51.9225", // Rotterdam coordinates - update if needed
      longitude: "4.4772",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "23:00",
      },
    ],
    priceRange: "€€",
    areaServed: [
      { "@type": "Country", name: "Netherlands" },
      { "@type": "Country", name: "Belgium" },
    ],
  };
}

/**
 * Generate structured data for Product/Service
 */
export function getServiceSchema(service?: {
  name: string;
  serviceType: string;
  description: string;
  url?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service?.name ?? "Power bank rental stations for events",
    serviceType: service?.serviceType ?? "Power bank rental station",
    description: service?.description ?? "",
    ...(service?.url ? { url: service.url } : {}),
    provider: { "@id": ORGANIZATION_ID },
    areaServed: [
      { "@type": "Country", name: "Netherlands" },
      { "@type": "Country", name: "Belgium" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Festival and event organizers, brands and advertisers",
    },
  };
}

/**
 * Generate structured data for WebSite
 */
export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/**
 * Generate BreadcrumbList schema
 */
export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.url}`,
    })),
  };
}

/**
 * Generate FAQPage schema
 */
export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generate Article schema for blog posts (if applicable)
 */
export function getArticleSchema({
  headline,
  description,
  image,
  datePublished,
  dateModified,
  author,
}: {
  headline: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    image: image || siteConfig.ogImage,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      "@type": "Organization",
      name: author || siteConfig.organization.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.organization.name,
      logo: {
        "@type": "ImageObject",
        url: siteConfig.organization.logo,
      },
    },
  };
}
