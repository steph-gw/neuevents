"use client";

import Image from "next/image";
import { useQuery } from "convex/react";
import { api } from "@/lib/convex";

const INSTAGRAM_URL = "https://www.instagram.com/neuevents/";
const INSTAGRAM_HANDLE = "@neuevents";

/** Instagram: a slow, endless row of recent posts that pauses under the pointer. */
export default function InstagramFeed() {
  const posts = useQuery(api.instagram.list, {});

  // Hide the section entirely if the feed is empty (but keep it while loading).
  if (posts && posts.length === 0) return null;

  const items = posts ?? Array.from({ length: 8 }, () => null);
  // The row is drawn twice so it can loop without a gap; the copy is hidden from screen readers.
  const loop = [...items, ...items];

  return (
    <section className="ds ds-section ix" id="instagram">
      <div className="ds-wrap ix-head">
        <span className="ds-label">{INSTAGRAM_HANDLE}</span>
        <a href={INSTAGRAM_URL} className="ds-link" target="_blank" rel="noopener noreferrer">
          Follow us
        </a>
      </div>

      <div className="ix-viewport">
        <div className={`ix-track${posts ? "" : " is-loading"}`}>
          {loop.map((post, i) => {
            const copy = i >= items.length;
            if (!post) {
              return <div key={`ig-skeleton-${i}`} className="ix-tile" aria-hidden />;
            }

            const image = post.images[0];
            const video = post.videos?.[0];
            const href = post.href ?? INSTAGRAM_URL;

            return (
              <a
                key={`${post._id}-${i}`}
                href={href}
                className="ix-tile"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View this post on Instagram (${INSTAGRAM_HANDLE})`}
                aria-hidden={copy || undefined}
                tabIndex={copy ? -1 : undefined}
              >
                {video ? (
                  <video src={video} muted loop playsInline preload="metadata" />
                ) : image ? (
                  <Image
                    src={image.url}
                    alt={image.alt ?? `Neu Events on Instagram — ${(i % items.length) + 1}`}
                    fill
                    sizes="240px"
                    quality={85}
                  />
                ) : null}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
