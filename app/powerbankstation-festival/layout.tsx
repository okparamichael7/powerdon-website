import type { Metadata } from "next";
import { getLocalizedPageMetadata } from "@/lib/seo-page";

export async function generateMetadata(): Promise<Metadata> {
  return getLocalizedPageMetadata("festivalStations");
}

export default function FestivalStationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
