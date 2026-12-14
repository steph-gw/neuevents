"use client";

import Image from "next/image";
import PlaceholderButton from "@/components/PlaceholderButton";
import HeroSlideshow from "@/components/home/HeroSlideshow";

const HERO_TAGS = [
  "Weddings",
  "Events",
  "Celebrations of Life",
  "Travel",
  "Hawaii",
] as const;

const PRESS_LOGOS = [
  {
    src: "/images/press/the-knot.png",
    alt: "The Knot",
    href: "https://www.theknot.com/marketplace/neu-events-honolulu-hi-211110",
    width: 393,
    height: 128,
    displayHeight: 20,
  },
  {
    src: "/images/press/owa.png",
    alt: "Oahu Wedding Association",
    href: "https://www.oahuweddingassociation.com/",
    width: 200,
    height: 200,
    displayHeight: 40,
  },
  {
    src: "/images/press/equally-wed.png",
    alt: "Equally Wed",
    href: "https://equallywed.com/hawaii-ranch-styled-lesbian-wedding/",
    width: 300,
    height: 45,
    displayHeight: 14,
  },
] as const;

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section className="hh" id="home">
      <div className="hh-stage">
        <div className="hh-frame">
          <HeroSlideshow sizes="(max-width: 900px) 100vw, 1280px" />
        </div>

        <div className="hh-meta">
          <p className="hh-tags">
            {HERO_TAGS.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </p>
          <div className="hh-press">
            {PRESS_LOGOS.map((logo) => (
              <a
                key={logo.alt}
                href={logo.href}
                className="hh-press-logo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={logo.alt}
              >
                <Image
                  src={logo.src}
                  alt=""
                  width={logo.width}
                  height={logo.height}
                  style={{ height: logo.displayHeight, width: "auto" }}
                />
              </a>
            ))}
          </div>
        </div>

        <h1 className="hh-title">
          <span className="hh-line">
            Where life&apos;s biggest moments deserve
          </span>
          <em className="hh-line">beautiful planning.</em>
        </h1>
      </div>

      <div className="hh-actions">
        <PlaceholderButton
          className="hh-btn"
          onClick={() => scrollToId("services")}
        >
          Explore Our Services
        </PlaceholderButton>
        <button
          type="button"
          className="hh-link"
          onClick={() => scrollToId("team")}
        >
          Our Story
        </button>
      </div>
    </section>
  );
}
