"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FAQStructuredData } from "@/components/seo/faq-structured-data";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { trackButtonClick } from "@/lib/analytics";

/**
 * Festival information (how it works, cost, key facts, screen, events, FAQ).
 * Built only from blocks that already exist on the site: the Reserve page's
 * headings, checkmark lists and grey box, and the Contact page's FAQ cards.
 */
export function FestivalSection({ showHeading = true }: { showHeading?: boolean }) {
  const { href, namespace } = useTranslation();
  const copy = namespace("festivalStations");

  return (
    <section id="festivals" className="scroll-mt-32">
      {/* FAQPage schema for the FAQ shown in this section */}
      <FAQStructuredData faqs={[...copy.faqs]} />

      {showHeading && (
        <div className="text-left mb-8">
          <h2 className="text-4xl lg:text-6xl font-light text-black mb-6">
            {copy.hero.title}
          </h2>
          <p className="text-gray-600 max-w-3xl text-lg mx-0">
            {copy.hero.subtitle}
          </p>
        </div>
      )}

      <p className="text-gray-600 max-w-3xl text-lg mx-0 mb-24">
        {copy.intro}
      </p>

      {/* How it works (same layout as the Reserve page USPs) */}
      <h2 className="text-3xl font-light text-black mb-8">
        {copy.howItWorks.title}
      </h2>
      <div className="space-y-8 max-w-2xl mb-32">
        {copy.howItWorks.steps.map((step) => (
          <div key={step.title} className="flex items-start space-x-4">
            <div className="flex-shrink-0 mt-1">
              <img src="/images/checkmark.png" alt="" className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-black mb-2">
                {step.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Cost and key facts (same layout as the Reserve page pilot box) */}
      <div className="mb-32 mt-16">
        <div className="bg-gray-50 rounded-lg p-8 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-light text-black mb-4">
              {copy.cost.title}
            </h2>
            {copy.cost.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-gray-600 text-lg max-w-2xl mx-auto mb-2"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {copy.specs.map((spec) => (
              <div key={spec.label} className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <img src="/images/checkmark.png" alt="" className="w-5 h-5" />
                </div>
                <p className="text-gray-700">
                  <span className="font-semibold text-black">
                    {spec.label}:
                  </span>{" "}
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Screen and events (same layout as the Reserve page USPs) */}
      <div className="space-y-8 max-w-2xl mb-32">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 mt-1">
            <img src="/images/checkmark.png" alt="" className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-black mb-2">
              {copy.screen.title}
            </h2>
            {copy.screen.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-gray-500 leading-relaxed mb-2">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 mt-1">
            <img src="/images/checkmark.png" alt="" className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-black mb-2">
              {copy.events.title}
            </h2>
            <p className="text-gray-500 leading-relaxed">
              {copy.events.list.join(" · ")}
            </p>
          </div>
        </div>
      </div>

      {/* FAQ (same layout as the Contact page FAQ) */}
      <div className="mb-32">
        <h2 className="text-3xl font-light text-black text-center mb-12">
          {copy.faqTitle}
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {copy.faqs.map((faq) => (
            <Card key={faq.question} className="bg-white border-gray-200">
              <CardContent className="p-6">
                <h3 className="text-black font-semibold mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600">{faq.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Call to action (same button styles as the Reserve and About pages) */}
      <div className="text-left mb-32">
        <h2 className="text-3xl font-light text-black mb-4">
          {copy.cta.title}
        </h2>
        <p className="text-gray-600 max-w-3xl text-lg mx-0">
          {copy.cta.description}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button
            onClick={() => {
              trackButtonClick("festival_section_reserve_cta");
              window.location.href = href("/reserve/form");
            }}
            className="bg-black text-white hover:bg-gray-800 px-8 py-3 font-medium"
          >
            {copy.cta.reserve}
          </Button>
          <Button
            onClick={() => {
              trackButtonClick("festival_section_advertising_cta");
              window.location.href = href("/advertising");
            }}
            variant="outline"
            className="border-black text-black hover:bg-black hover:text-white px-8 py-3 font-medium bg-transparent"
          >
            {copy.cta.advertise}
          </Button>
        </div>
        <p className="mt-8">
          <Link
            href={href("/kennisbank")}
            className="text-gray-600 underline underline-offset-4 hover:text-black"
          >
            {copy.guidesLink}
          </Link>
        </p>
      </div>
    </section>
  );
}
