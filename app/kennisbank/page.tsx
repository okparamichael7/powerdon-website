"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { StickyHeader } from "@/components/sticky-header";
import { Footer } from "@/components/footer";
import { useTranslation } from "@/lib/i18n/useTranslation";

// Same building blocks as the Reserve page hero and the Contact page FAQ cards
export default function GuidesIndexPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { href, namespace } = useTranslation();
  const copy = namespace("guides");

  return (
    <div className="min-h-screen bg-white">
      <StickyHeader isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <div className="container mx-auto px-6 py-12 pt-32">
        <div className="text-left mb-16">
          <h1 className="text-4xl lg:text-6xl font-light text-black mb-6">
            {copy.index.title}
          </h1>
          <p className="text-gray-600 max-w-3xl text-lg mx-0">
            {copy.index.intro}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mb-32">
          {copy.articles.map((article) => (
            <Link key={article.slug} href={href(`/kennisbank/${article.slug}`)}>
              <Card className="h-full bg-white border-gray-200">
                <CardContent className="p-6">
                  <h2 className="text-black font-semibold mb-3">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 mb-4">{article.description}</p>
                  <span className="text-gray-600 underline underline-offset-4">
                    {copy.readMore}
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
