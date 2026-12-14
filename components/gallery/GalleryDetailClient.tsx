"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/lib/convex";
import { toTitleCase } from "@/lib/gallery-types";
import RichText from "@/components/gallery/RichText";
import Lightbox from "@/components/gallery/Lightbox";
import type { Doc } from "@/convex/_generated/dataModel";

type Segment = { type: "text"; text: string } | { type: "link"; text: string; href: string };

function hasContent(segs: Segment[]): boolean {
  return segs.some((s) => s.text.trim().length > 0);
}

function collectionForType(type: string): string {
  return type === "wedding" ? "weddings" : "events";
}

/** Extracts a YouTube video id from watch/share/embed URLs. Returns null if not YouTube. */
function youTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return u.pathname.slice(1) || null;
    if (host.endsWith("youtube.com")) {
      if (u.pathname === "/watch") return u.searchParams.get("v");
      const m = u.pathname.match(/^\/(?:embed|shorts)\/([^/?]+)/);
      if (m) return m[1];
    }
    return null;
  } catch {
    return null;
  }
}

export default function GalleryDetailClient({
  slug,
  type,
  collection,
  tab = "all",
  initialEntry,
  initialAll,
}: {
  slug: string;
  type: string;
  collection: string;
  tab?: string;
  initialEntry?: Doc<"gallery"> | null;
  initialAll?: Pick<Doc<"gallery">, "_id" | "name" | "slug" | "type" | "date">[];
}) {
  // Live data once connected; the server's copy until then, so the first HTML has the full album.
  const entry = useQuery(api.gallery.getBySlug, { slug, type }) ?? initialEntry;
  const allEntries = useQuery(api.gallery.list, {}) ?? initialAll;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Build the sibling list to match the gallery listing the visitor came from:
  // "all" traverses every entry (date desc); a specific tab stays within its type.
  const tabType = tab === "weddings" ? "wedding" : tab === "events" ? "events" : null;
  const siblings = allEntries
    ? [...allEntries]
        .sort((a, b) => b.date.localeCompare(a.date))
        .filter((e) => (tabType ? e.type === tabType : true))
    : undefined;

  const backHref = tab === "all" ? "/gallery" : `/gallery?tab=${tab}`;
  const tabSuffix = tab === "all" ? "" : `?tab=${tab}`;

  if (entry === undefined) {
    return (
      <main className="ds ds-section axa">
        <div className="axa-wrap">
          <div className="ax-loading gx-skel" aria-busy="true" aria-label="Loading…" />
        </div>
      </main>
    );
  }

  if (entry === null) {
    return (
      <main className="ds ds-section axa">
        <div className="axa-wrap axa-head">
          <p className="ds-body">Not found.</p>
          <Link href={backHref} className="ds-btn">
            ← Back to Gallery
          </Link>
        </div>
      </main>
    );
  }

  const videoId = entry.videoUrl ? youTubeId(entry.videoUrl) : null;
  // When an entry has a film, its listing cover isn't repeated in the photo
  // grid below the video.
  const coverIdx = entry.coverIndex ?? 0;
  const images = videoId ? entry.images.filter((_, i) => i !== coverIdx) : entry.images;
  const locationSegs = entry.location as Segment[];
  const photographySegs = entry.photography as Segment[];
  const descriptionSegs = entry.description as Segment[];
  const styled = entry.slug === "styled-photo-shoot" || entry.slug === "equally-wed-photoshoot";
  const badge = entry.type === "wedding" ? "Wedding" : styled ? "Styled Shoot" : "Event";

  const currentIndex = siblings?.findIndex((e) => e.slug === slug) ?? -1;
  const prev = siblings && currentIndex > 0 ? siblings[currentIndex - 1] : null;
  const next =
    siblings && currentIndex >= 0 && currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null;

  return (
    <main className="ds ds-section axa">
      <div className="axa-wrap">
        <Link href={backHref} className="ax-back">
          ← Back
        </Link>

        <header className="axa-head">
          <span className="ds-label">{badge}</span>
          <h1 className="ds-display ax-title">{toTitleCase(entry.name)}</h1>
          {hasContent(locationSegs) || hasContent(photographySegs) ? (
            <p className="ax-meta-line">
              {hasContent(locationSegs) ? (
                <span>
                  <RichText segments={locationSegs} />
                </span>
              ) : null}
              {hasContent(locationSegs) && hasContent(photographySegs) ? <span aria-hidden>·</span> : null}
              {hasContent(photographySegs) ? (
                <span>
                  <RichText segments={photographySegs} />
                </span>
              ) : null}
            </p>
          ) : null}
          {hasContent(descriptionSegs) ? (
            <p className="ds-body ax-desc axa-desc">
              <RichText segments={descriptionSegs} />
            </p>
          ) : null}
        </header>

        {videoId ? (
          <div className="ax-film">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              title={`${entry.name} — film`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        ) : null}

        {images.length > 0 ? (
          <div className="axa-grid">
            {images.map((img, i) => (
              <button
                key={i}
                type="button"
                className="ax-photo axa-photo"
                onClick={() => setLightboxIndex(i)}
                aria-label={`View photo ${i + 1}`}
              >
                <Image
                  src={img.url}
                  alt={img.alt ?? `${entry.name} — photo ${i + 1}`}
                  fill
                  sizes="(max-width: 900px) 50vw, 380px"
                  quality={85}
                />
              </button>
            ))}
          </div>
        ) : null}

        {prev || next ? (
          <nav className="ax-nav" aria-label="Gallery navigation">
            {prev ? (
              <Link href={`/gallery/${collectionForType(prev.type)}/${prev.slug}${tabSuffix}`} className="ax-nav-link">
                <span className="ds-label">← Previous</span>
                <span className="ds-h3">{toTitleCase(prev.name)}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/gallery/${collectionForType(next.type)}/${next.slug}${tabSuffix}`}
                className="ax-nav-link ax-nav-link--next"
              >
                <span className="ds-label">Next →</span>
                <span className="ds-h3">{toTitleCase(next.name)}</span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        ) : null}
      </div>

      <Lightbox
        images={images}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
        altBase={entry.name}
      />
    </main>
  );
}
