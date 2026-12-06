"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { StickyHeader } from "@/components/sticky-header";
import { Footer } from "@/components/footer";
import { FestivalSection } from "@/components/festival-section";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { trackButtonClick } from "@/lib/analytics";

// Same template as the Reserve page (app/reserve/page.tsx)
export default function FestivalStationsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { href, namespace } = useTranslation();
  const copy = namespace("festivalStations");
  const reserveCopy = namespace("reserve");

  return (
    <div className="min-h-screen bg-white">
      <StickyHeader isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <div className="container mx-auto px-6 py-12 pt-32">
        {/* Hero Section */}
        <div className="text-left mb-4">
          <h1 className="text-4xl lg:text-6xl font-light text-black mb-6">
            {copy.hero.title}
          </h1>
          <p className="text-gray-600 max-w-3xl text-lg mx-0">
            {copy.hero.subtitle}
          </p>
          <div className="mt-8">
            <Button
              onClick={() => {
                trackButtonClick("festival_page_hero_cta");
                window.location.href = href("/reserve/form");
              }}
              className="bg-black text-white hover:bg-gray-800 px-8 py-3 font-medium"
            >
              {copy.cta.reserve}
            </Button>
          </div>
        </div>

        {/* Product Images Section */}
        <div className="w-full mb-32 mt-[89px] px-0">
          <div className="grid grid-cols-1 max-[450px]:grid-cols-1 min-[450px]:grid-cols-2 gap-8 w-full my-16 mb-0">
            <div className="w-full">
              <img
                src="/images/powerbanks.png"
                alt={reserveCopy.gallery.firstAlt}
                className="w-full h-auto rounded-lg shadow-lg object-cover"
              />
            </div>
            <div className="w-full">
              <img
                src="/images/charger-on-event.png"
                alt={copy.hero.imageAlt}
                className="w-full h-auto rounded-lg shadow-lg object-cover"
              />
            </div>
          </div>
        </div>

        <FestivalSection showHeading={false} />
      </div>

      <Footer />
    </div>
  );
}
