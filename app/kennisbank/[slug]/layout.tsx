import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRequestLocale } from "@/lib/i18n/detectLocale";
import { getTranslations } from "@/lib/i18n/getTranslations";
import { localizePath } from "@/lib/i18n/config";
import { generateMetadata as buildMetadata, siteConfig } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

async function getArticle(slug: string) {
  const locale = await getRequestLocale();
  const messages = await getTranslations(locale);
  const article = messages.guides.articles.find((item) => item.slug === slug);
  return { locale, article };
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const { locale, article } = await getArticle(slug);
  if (!article) return {};

  return buildMetadata({
    title: article.title,
    description: article.description,
    path: `/kennisbank/${slug}`,
    locale,
    type: "article",
  });
}

export default async function GuideArticleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Params;
}) {
  const { slug } = await params;
  const { locale, article } = await getArticle(slug);
  if (!article) notFound();

  const localized = localizePath(`/kennisbank/${slug}`, locale);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    inLanguage: locale,
    datePublished: article.updated,
    dateModified: article.updated,
    mainEntityOfPage: `${siteConfig.url}${localized}`,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    author: { "@id": `${siteConfig.url}/#organization` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {children}
    </>
  );
}
