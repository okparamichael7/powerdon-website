import type { Metadata } from "next";
import { getLocalizedPageMetadata } from "@/lib/seo-page";

export async function generateMetadata(): Promise<Metadata> {
  return getLocalizedPageMetadata("guides");
}

export default function GuidesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
