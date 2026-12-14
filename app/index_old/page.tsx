import type { Metadata } from "next";
import Hero from "@/components/home-index-old/Hero";
import AboutSection from "@/components/home-index-old/AboutSection";
import Featured from "@/components/home-index-old/Featured";
import Services from "@/components/home-index-old/Services";
import Awards from "@/components/home-index-old/Awards";
import CtaBanner from "@/components/home-index-old/CtaBanner";
import InstagramFeed from "@/components/home-index-old/InstagramFeed";
import HomeTestimonials from "@/components/home-index-old/HomeTestimonials";
import { buildPageMetadata } from "@/lib/metadata";
import "./index-old.css";
import {
  SITE_BROWSER_TITLE,
  SITE_DESCRIPTION,
  SITE_OG_DESCRIPTION,
  SITE_OG_TITLE,
} from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_BROWSER_TITLE,
  description: SITE_DESCRIPTION,
  openGraphTitle: SITE_OG_TITLE,
  openGraphDescription: SITE_OG_DESCRIPTION,
  path: "/index_old",
  noIndex: true,
});

export default function IndexOldPage() {
  return (
    <div className="index-old-fonts">
      <Hero />

      <Services />

      <Featured />

      <HomeTestimonials />

      <AboutSection />

      <Awards />
      <CtaBanner />
      <InstagramFeed />
    </div>
  );
}
