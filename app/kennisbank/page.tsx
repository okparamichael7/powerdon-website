"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { StickyHeader } from "@/components/sticky-header";
import { Footer } from "@/components/footer";
import { useTranslation } from "@/lib/i18n/useTranslation";

export default function GuidesIndexPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { href, namespace } = useTranslation();
  const copy = namespace("guides");

  return (
    <div className="min-h-screen bg-white">
      <StickyHeader isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <section className="pt-40 pb-12 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h1 className="text-4xl lg:text-6xl font-light text-black leading-tight tracking-[-0.005em] mb-6">
              {copy.index.title}
            </h1>
            <p className="text-xl text-gray-600">{copy.index.intro}</p>
          </div>
        </div>
      </section>

      <section className="pb-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl">
            {copy.articles.map((article) => (
              <Link
                key={article.slug}
                href={href(`/kennisbank/${article.slug}`)}
                className="group"
              >
                <Card className="h-full bg-white border border-gray-200 shadow-lg transition-shadow group-hover:shadow-xl">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold mb-3 text-black">
                      {article.title}
                    </h2>
                    <p className="text-gray-500 text-sm mb-4">
                      {article.description}
                    </p>
                    <span className="text-sm text-black underline underline-offset-4">
                      {copy.readMore}
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
