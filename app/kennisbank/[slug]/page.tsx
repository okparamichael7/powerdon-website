"use client";

import { useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { StickyHeader } from "@/components/sticky-header";
import { Footer } from "@/components/footer";
import { useLocale, useTranslation } from "@/lib/i18n/useTranslation";
import { trackButtonClick } from "@/lib/analytics";
import { FESTIVAL_INFO_PATH } from "@/lib/festival-info";

// Same layout as the Privacy Policy and Terms pages (components/legal-page.tsx)
export default function GuideArticlePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { slug } = useParams<{ slug: string }>();
  const { href, namespace } = useTranslation();
  const locale = useLocale();
  const copy = namespace("guides");
  const article = copy.articles.find((item) => item.slug === slug);

  if (!article) notFound();

  const updated = new Date(article.updated).toLocaleDateString(
    locale === "nl" ? "nl-NL" : "en-GB",
    { day: "numeric", month: "long", year: "numeric" },
  );
  const others = copy.articles.filter((item) => item.slug !== slug);

  return (
    <div className="min-h-screen bg-white">
      <StickyHeader isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <div className="container mx-auto max-w-4xl px-6 py-12 pt-32">
        <article className="prose prose-lg max-w-none">
          <p className="mb-8 text-gray-600">
            <Link href={href("/kennisbank")} className="hover:text-black">
              ← {copy.backToIndex}
            </Link>
          </p>
          <h1 className="mb-8 text-4xl font-light text-black">
            {article.title}
          </h1>
          <p className="mb-8 text-gray-600">
            <strong>{copy.updatedLabel}:</strong>{" "}
            <time dateTime={article.updated}>{updated}</time>
          </p>
          <p className="mb-8 leading-relaxed text-gray-700">{article.intro}</p>

          <div className="space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="mb-4 text-2xl font-semibold text-black">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mb-4 leading-relaxed text-gray-700"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets.length > 0 && (
                  <ul className="mb-4 list-disc space-y-2 pl-6 text-gray-700">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 mb-4 rounded-lg bg-gray-50 p-6">
            <h2 className="mb-2 text-2xl font-semibold text-black">
              {copy.cta.title}
            </h2>
            <p className="mb-6 text-gray-700">{copy.cta.description}</p>
            <Button
              onClick={() => {
                trackButtonClick(`guide_cta_${article.slug}`);
                window.location.href = href(FESTIVAL_INFO_PATH);
              }}
              className="bg-black text-white hover:bg-gray-800 px-8 py-3 font-medium"
            >
              {copy.cta.button}
            </Button>
          </div>

          <section className="mt-12 mb-16">
            <h2 className="mb-4 text-2xl font-semibold text-black">
              {copy.moreTitle}
            </h2>
            <ul className="mb-4 list-disc space-y-2 pl-6 text-gray-700">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={href(`/kennisbank/${item.slug}`)}
                    className="underline underline-offset-4 hover:text-black"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>

      <Footer />
    </div>
  );
}
