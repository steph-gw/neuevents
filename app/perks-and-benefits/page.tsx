import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PERKS_SECTIONS, type PerksSection } from "@/lib/perks-data";
import { buildPageMetadata } from "@/lib/metadata";

/* The same four photos clients see on the Client Access sign-in page (labels kept as alt context). */
const ACCESS_FEATURES = [
  { label: "Vendor Discounts", image: "/images/client-perks/linens.png", alt: "Elegant event table setting with blush linens and florals" },
  { label: "Promo Codes", image: "/images/client-perks/flashlab.png", alt: "FlashLab photo booth at an outdoor event" },
  { label: "Exclusive Offers", image: "/images/client-perks/porsche.png", alt: "White Porsche convertible rental" },
  { label: "Hawai'i Partners", image: "/images/client-perks/canoe-cooler.jpg", alt: "Canoe cooler from The Nalu Collective" },
] as const;

export const metadata: Metadata = buildPageMetadata({
  title: "Client Perks & Benefits | neu events",
  description:
    "As a neu events client, enjoy preferential vendor pricing, referral benefits for family and friends, and our Share the Love décor program.",
  openGraphTitle: "Client Perks & Benefits | neu events",
  openGraphDescription:
    "Value-added benefits for neu events clients — from vendor discounts to referral perks and shared wedding décor.",
  path: "/perks-and-benefits",
});

/** "contact us" / "Reach out to us" link to the contact page. */
function linkifyContact(text: string) {
  for (const phrase of ["contact us", "Reach out to us"]) {
    if (text.includes(phrase)) {
      const [before, after] = text.split(phrase);
      return (
        <>
          {before}
          <Link href="/contact" className="ds-inline">
            {phrase}
          </Link>
          {after}
        </>
      );
    }
  }
  return text;
}

function Perk({ p, low }: { p: PerksSection; low: boolean }) {
  return (
    <article className={`pxa-item${low ? " pxa-low" : ""}`}>
      <div className="px-img pxa-img">
        <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 380px" quality={90} />
      </div>
      {p.photoCredit ? (
        <span className="ds-credit">
          Photo{" "}
          <a href={p.photoCredit.href} target="_blank" rel="noopener noreferrer">
            {p.photoCredit.label.replace(/^BY\s+/i, "")}
          </a>
        </span>
      ) : null}
      <span className="ds-label">{p.eyebrow}</span>
      <h2 className="ds-h3">
        {p.title} {p.titleEm}
      </h2>
      {p.paragraphs.map((t) => (
        <p key={t} className="ds-body">
          {linkifyContact(t)}
        </p>
      ))}
    </article>
  );
}

export default function PerksPage() {
  return (
    <main>
      <section className="ds ds-section pxa">
        <div className="ds-wrap">
          <header className="ds-head ds-head--center">
            <span className="ds-label">Perks &amp; Benefits</span>
            <h1 className="ds-display">Client Perks</h1>
            <p className="ds-body ds-head-lead">
              As a client of neu events, enjoy various perks and &ldquo;value-added&rdquo; benefits designed
              to make your celebration — and those of the people you love — even more special.
            </p>
          </header>
          <div className="pxa-grid">
            {PERKS_SECTIONS.map((p, i) => (
              <Perk key={p.id} p={p} low={i === 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="ds px-partner" aria-labelledby="preferred-partner">
        <div className="ds-wrap px-partner-grid">
          <a
            href="https://www.alohaartisans.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-img px-partner-img"
            aria-label="Visit Aloha Artisans"
          >
            <Image
              src="/images/client-perks/aloha-artisans.png"
              alt="Bride and groom dancing under a tent with string lights"
              fill
              sizes="(max-width: 900px) 100vw, 640px"
              quality={90}
            />
          </a>
          <div className="px-partner-text">
            <span className="ds-label">Preferred Rental Partner</span>
            <h2 className="ds-h2" id="preferred-partner">
              Aloha Artisans
            </h2>
            <p className="ds-body">
              Aloha Artisans is our preferred rental partner. As a neu events client, enjoy a preferred
              partner discount from neu events on your Aloha Artisans rentals.
            </p>
            <a
              href="https://www.alohaartisans.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="ds-btn ds-btn--outline"
            >
              Visit Aloha Artisans ↗
            </a>
          </div>
        </div>
      </section>

      <section className="ds ds-section ds-section--paper pxa-access">
        <div className="ds-wrap pxa-access-grid">
          <div className="px-access-text">
            <span className="ds-label">Client Access</span>
            <h2 className="ds-h2">Exclusive Perks</h2>
            <p className="ds-body">
              Current neu events clients can access our curated list of vendor discounts, promo codes, and
              exclusive offers from our trusted partners across Hawai&apos;i.
            </p>
            <Link href="/just-for-clients" className="ds-btn">
              Access Client Perks →
            </Link>
          </div>
          <ul className="pxa-tiles" aria-hidden="true">
            {ACCESS_FEATURES.map((f) => (
              <li key={f.label}>
                <span className="pxa-tile-img">
                  <Image src={f.image} alt="" fill sizes="(max-width: 900px) 45vw, 300px" quality={85} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
