import type { Metadata } from "next";
import { FAQStructuredData } from "@/components/seo/faq-structured-data";
import { getRequestLocale } from "@/lib/i18n/detectLocale";
import { getTranslations } from "@/lib/i18n/getTranslations";
import { getLocalizedPageMetadata } from "@/lib/seo-page";

export async function generateMetadata(): Promise<Metadata> {
  return getLocalizedPageMetadata("festivalStations");
}

export default async function FestivalStationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getRequestLocale();
  const messages = await getTranslations(locale);

  return (
    <>
      <FAQStructuredData faqs={[...messages.festivalStations.faqs]} />
      {children}
    </>
  );
}
