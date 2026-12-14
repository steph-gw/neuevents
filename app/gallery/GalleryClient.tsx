"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/lib/convex";
import { toTitleCase } from "@/lib/gallery-types";
import RichText from "@/components/gallery/RichText";
import type { Doc } from "@/convex/_generated/dataModel";

type GalleryEntry = Doc<"gallery">;
type Segment = { type: "text"; text: string } | { type: "link"; text: string; href: string };
type FilterKey = "all" | "wedding" | "events";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "wedding", label: "Weddings" },
  { key: "events", label: "Events" },
];

const collectionFor = (type: string) => (type === "wedding" ? "weddings" : "events");
const filterFromTab = (tab: string | null): FilterKey => (tab === "weddings" ? "wedding" : tab === "events" ? "events" : "all");
const tabParamFor = (filter: FilterKey) => (filter === "wedding" ? "weddings" : filter === "events" ? "events" : "all");
const hasContent = (segs: Segment[]) => segs.some((s) => s.text.trim().length > 0);
const isStyledShoot = (slug: string) => slug === "styled-photo-shoot" || slug === "equally-wed-photoshoot";

function GalleryCard({ entry, tab }: { entry: GalleryEntry; tab: string }) {
  const cover = entry.images[entry.coverIndex ?? 0] ?? entry.images[0];
  const location = entry.location as Segment[];
  const photography = entry.photography as Segment[];
  const href = `/gallery/${collectionFor(entry.type)}/${entry.slug}${tab === "all" ? "" : `?tab=${tab}`}`;
  const badge = entry.type === "wedding" ? "Wedding" : isStyledShoot(entry.slug) ? "Styled Shoot" : "Event";

  return (
    <article className="gx-card">
      <Link href={href} className="gx-link">
        <span className="gx-img gxa-img">
          {cover ? (
            <Image
              src={cover.url}
              alt={cover.alt ?? entry.name}
              fill
              sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 380px"
              quality={85}
            />
          ) : null}
        </span>
        <span className="ds-label">{badge}</span>
        <h2 className="ds-h3">{toTitleCase(entry.name)}</h2>
      </Link>
      {hasContent(location) || hasContent(photography) ? (
        <p className="gx-meta-block">
          {hasContent(location) ? (
            <span>
              <RichText segments={location} />
            </span>
          ) : null}
          {hasContent(photography) ? (
            <span>
              <RichText segments={photography} />
            </span>
          ) : null}
        </p>
      ) : null}
      <Link href={href} className="ds-link gx-more">
        Read More
      </Link>
    </article>
  );
}

/** Gallery: title left, intro right, filter tabs, then every album as an even three-across grid. */
export default function GalleryClient({
  initialTab,
  initialEntries,
}: {
  initialTab: string | null;
  initialEntries?: GalleryEntry[];
}) {
  // Live data once connected; the server's copy until then.
  const entries = useQuery(api.gallery.list, {}) ?? initialEntries;
  const router = useRouter();

  const [filter, setFilterState] = useState<FilterKey>(filterFromTab(initialTab));
  const activeTab = tabParamFor(filter);

  const setFilter = (key: FilterKey) => {
    setFilterState(key);
    router.replace(key === "all" ? "/gallery" : `/gallery?tab=${tabParamFor(key)}`, { scroll: false });
  };

  // A marker just above the tabs: once it scrolls under the header, the tabs are stuck.
  const marker = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const el = marker.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting), { rootMargin: "-94px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const visible = useMemo(() => {
    if (!entries) return undefined;
    const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));
    return filter === "all" ? sorted : sorted.filter((e) => e.type === filter);
  }, [entries, filter]);

  return (
    <main className="ds ds-section gxa">
      <div className="gxa-wrap">
        <div className="gxa-top">
          <div>
            <span className="ds-label">Gallery</span>
            <h1 className="ds-display gx-title">Weddings &amp; Events</h1>
          </div>
          <p className="ds-body">
            A curated collection of the celebrations we&apos;ve had the honor of bringing to life across
            Hawaii — from weddings to galas, conferences, and styled shoots.
          </p>
        </div>

        <div ref={marker} aria-hidden style={{ height: 1 }} />
        <div className={`gx-tabs${stuck ? " is-stuck" : ""}`} role="tablist" aria-label="Filter gallery">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="gxa-grid">
          {visible === undefined
            ? Array.from({ length: 6 }).map((_, i) => <div key={i} className="gxa-img gx-skel" aria-hidden />)
            : visible.map((entry) => <GalleryCard key={entry._id} entry={entry} tab={activeTab} />)}
        </div>
        {visible && visible.length === 0 ? <p className="ds-body gx-empty">No entries yet.</p> : null}
      </div>
    </main>
  );
}
