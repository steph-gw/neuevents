import type { Metadata } from "next";
import CtaBanner from "@/components/home/CtaBanner";
import DesignTip from "@/components/tips-ideas/DesignTip";
import IdeasHero from "@/components/tips-ideas/IdeasHero";
import LoveInAction from "@/components/tips-ideas/LoveInAction";
import TipTalks from "@/components/tips-ideas/TipTalks";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Tips & Ideas | neu events",
  description:
    "Wedding and event planning tips, design ideas, and inspiration from the neu events team in Hawaii.",
  openGraphTitle: "Tips & Ideas | neu events",
  openGraphDescription:
    "Planning inspiration, vendor insights, and thoughtful ideas for weddings and events — from the neu events team.",
  path: "/tips-ideas",
});

export default function IdeasPage() {
  return (
    <main className="ideas-page">
      <IdeasHero />
      <LoveInAction />
      <DesignTip />
      <TipTalks />
      <CtaBanner />
    </main>
  );
}
