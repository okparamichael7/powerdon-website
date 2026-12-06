import {
  getOrganizationSchema,
  getLocalBusinessSchema,
  getServiceSchema,
  getWebSiteSchema,
  siteConfig,
} from "@/lib/seo";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages/en";

/**
 * Structured Data Component (Server Component)
 * Renders JSON-LD structured data for SEO and AI answer engines
 */
export function StructuredDataServer({
  locale,
  schemaCopy,
}: {
  locale: Locale;
  schemaCopy: Messages["seo"]["schema"];
}) {
  const pageUrl = (path: string) => {
    const localized = localizePath(path, locale);
    return `${siteConfig.url}${localized === "/" ? "" : localized}`;
  };

  const schemas = [
    getOrganizationSchema(schemaCopy.organizationDescription),
    getLocalBusinessSchema(schemaCopy.organizationDescription),
    {
      ...getServiceSchema({
        ...schemaCopy.services.stations,
        url: pageUrl("/reserve"),
      }),
      inLanguage: locale,
    },
    {
      ...getServiceSchema({
        ...schemaCopy.services.advertising,
        url: pageUrl("/advertising"),
      }),
      inLanguage: locale,
    },
    { ...getWebSiteSchema(), inLanguage: locale },
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
