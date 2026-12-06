"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StickyHeader } from "@/components/sticky-header";
import { Footer } from "@/components/footer";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { trackButtonClick } from "@/lib/analytics";

export default function FestivalStationsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { href, namespace } = useTranslation();
  const copy = namespace("festivalStations");

  return (
    <div className="min-h-screen bg-white">
      <StickyHeader isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <section className="py-0 bg-white relative">
        <div className="w-full h-[60vh] relative flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40 z-[1]" />
          <h1 className="text-4xl font-light text-white leading-tight absolute z-10 text-left left-6 right-6 top-1/2 transform -translate-y-1/2 lg:text-6xl max-w-4xl">
            {copy.hero.title}
            <span className="block mt-4 text-gray-300 text-2xl lg:text-3xl leading-snug">
              {copy.hero.subtitle}
            </span>
          </h1>
          <img
            src="/images/charger-on-event.png"
            alt={copy.hero.imageAlt}
            className="w-full h-full object-cover object-[center_35%]"
          />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <p className="text-2xl text-black leading-relaxed lg:text-3xl tracking-[-0.015em] font-light">
              {copy.intro}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-light text-black mb-10">
            {copy.howItWorks.title}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {copy.howItWorks.steps.map((step) => (
              <Card
                key={step.title}
                className="bg-white border border-gray-200 shadow-lg"
              >
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-black">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-light text-black mb-6">
              {copy.cost.title}
            </h2>
            {copy.cost.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-lg text-gray-600 mb-4">
                {paragraph}
              </p>
            ))}
          </div>
          <div>
            <h2 className="text-4xl font-light text-black mb-6">
              {copy.specsTitle}
            </h2>
            <dl className="divide-y divide-gray-200 border-y border-gray-200">
              {copy.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col sm:flex-row sm:justify-between gap-1 py-4"
                >
                  <dt className="text-gray-500">{spec.label}</dt>
                  <dd className="text-black font-medium sm:text-right">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-light text-black mb-6">
              {copy.screen.title}
            </h2>
            {copy.screen.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-lg text-gray-600 mb-4">
                {paragraph}
              </p>
            ))}
          </div>
          <div>
            <h2 className="text-4xl font-light text-black mb-6">
              {copy.events.title}
            </h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {copy.events.list.map((event) => (
                <li
                  key={event}
                  className="border border-gray-200 rounded-md px-4 py-3 text-black"
                >
                  {event}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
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
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 mb-20">
          <div className="max-w-4xl">
            <h2 className="text-4xl font-light text-black mb-6">
              {copy.cta.title}
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl">
              {copy.cta.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={href("/reserve/form")}>
                <Button
                  onClick={() => trackButtonClick("festival_stations_reserve_cta")}
                  className="bg-black text-white hover:bg-gray-800 px-8 py-3 font-medium"
                >
                  {copy.cta.reserve}
                </Button>
              </Link>
              <Link href={href("/advertising")}>
                <Button
                  onClick={() =>
                    trackButtonClick("festival_stations_advertising_cta")
                  }
                  variant="outline"
                  className="border-black text-black hover:bg-black hover:text-white px-8 py-3 font-medium bg-transparent"
                >
                  {copy.cta.advertise}
                </Button>
              </Link>
            </div>
            <Link
              href={href("/kennisbank")}
              className="inline-block mt-8 text-black underline underline-offset-4 hover:text-gray-600"
            >
              {copy.guidesLink}
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
