"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HOME_HERO_SLIDES as SLIDES } from "@/lib/home-hero-slides";

const INTERVAL_MS = 5200;

/** Slow crossfade through the hero photos. Pauses while the tab is hidden. */
export default function HeroSlideshow({ sizes, start = 0 }: { sizes: string; start?: number }) {
  const [index, setIndex] = useState(start % SLIDES.length);

  useEffect(() => {
    const id = setInterval(() => {
      if (document.hidden) return;
      setIndex((i) => (i + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hh-slides">
      {SLIDES.map((slide, i) => (
        <div key={slide.src} className={`hh-slide${i === index ? " is-active" : ""}`} aria-hidden={i !== index}>
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            sizes={sizes}
            quality={84}
            priority={i === start}
            loading={i === start ? undefined : "lazy"}
            style={{ objectFit: "cover", objectPosition: slide.position }}
          />
        </div>
      ))}
    </div>
  );
}
