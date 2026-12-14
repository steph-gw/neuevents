import type { Metadata } from "next";
import { fetchGalleryList, type GalleryEntry } from "@/lib/convex-server";
import { buildPageMetadata } from "@/lib/metadata";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Weddings & Events Gallery | neu events",
  description:
    "Browse weddings, galas, conferences, and celebrations planned by neu events across Hawaii.",
  openGraphTitle: "Weddings & Events Gallery | neu events",
  openGraphDescription:
    "A curated collection of weddings and events we've had the honor of bringing to life across Hawaii.",
  path: "/gallery",
});

type Props = { searchParams: Promise<{ tab?: string }> };

/** Albums are fetched on the server too, so the first HTML already lists every album for search engines. */
export default async function GalleryPage({ searchParams }: Props) {
  const { tab } = await searchParams;
  let initialEntries: GalleryEntry[] | undefined;
  try {
    // Cards only show the cover photo, so send just that one per album.
    initialEntries = (await fetchGalleryList()).map((e) => {
      const cover = e.images[e.coverIndex ?? 0] ?? e.images[0];
      return { ...e, images: cover ? [cover] : [], coverIndex: 0 };
    });
  } catch {
    initialEntries = undefined; // the browser still loads them live
  }
  return <GalleryClient initialTab={tab ?? null} initialEntries={initialEntries} />;
}
