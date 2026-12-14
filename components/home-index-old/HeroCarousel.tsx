"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { HERO_SLIDES } from "@/lib/data";

const INTERVAL_MS = 4500;

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  const advance = useCallback(() => {
    setCurrent((c) => (c + 1) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    setReduceMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(advance, INTERVAL_MS);
    return () => clearInterval(id);
  }, [reduceMotion, advance]);

  return (
    <div className="hv2-carousel" aria-hidden>
      {HERO_SLIDES.map((slide, i) => {
        const isCurrent = i === current;
        return (
          <div
            key={slide.src}
            className={`hv2-slide${isCurrent ? " hv2-slide--current" : ""}`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              unoptimized
              priority={i <= 1}
              sizes="(max-width: 900px) 100vw, 560px"
              className={
                isCurrent && !reduceMotion ? "hv2-slide-img" : undefined
              }
              style={{ objectPosition: slide.position }}
            />
          </div>
        );
      })}
    </div>
  );
}
