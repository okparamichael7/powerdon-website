"use client";

import { useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { StickyHeader } from "@/components/sticky-header";
import { Footer } from "@/components/footer";
import { useLocale, useTranslation } from "@/lib/i18n/useTranslation";
import { trackButtonClick } from "@/lib/analytics";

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

      <article className="pt-40 pb-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <Link
              href={href("/kennisbank")}
              className="text-sm text-gray-500 hover:text-black"
            >
              ← {copy.backToIndex}
            </Link>
            <h1 className="mt-6 text-4xl lg:text-5xl font-light text-black leading-tight tracking-[-0.005em] mb-4">
              {article.title}
            </h1>
            <p className="text-sm text-gray-500 mb-10">
              {copy.updatedLabel}:{" "}
              <time dateTime={article.updated}>{updated}</time>
            </p>
            <p className="text-xl text-gray-700 leading-relaxed mb-12">
              {article.intro}
            </p>

            {article.sections.map((section) => (
              <section key={section.heading} className="mb-10">
                <h2 className="text-2xl font-light text-black mb-4">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-lg text-gray-600 leading-relaxed mb-4"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets.length > 0 && (
                  <ul className="list-disc pl-6 space-y-2 text-lg text-gray-600">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="mt-16 rounded-lg border border-gray-200 p-8 shadow-lg">
              <h2 className="text-2xl font-light text-black mb-3">
                {copy.cta.title}
              </h2>
              <p className="text-gray-600 mb-6">{copy.cta.description}</p>
              <Link href={href("/powerbankstation-festival")}>
                <Button
                  onClick={() => trackButtonClick(`guide_cta_${article.slug}`)}
                  className="bg-black text-white hover:bg-gray-800 px-8 py-3 font-medium"
                >
                  {copy.cta.button}
                </Button>
              </Link>
            </div>

            <ul className="mt-16 space-y-3">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={href(`/kennisbank/${item.slug}`)}
                    className="text-black underline underline-offset-4 hover:text-gray-600"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
