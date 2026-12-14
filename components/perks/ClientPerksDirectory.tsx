"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CLIENT_PERK_CATEGORIES, type ClientPerkVendor } from "@/lib/client-perks-data";

const ALL_CATEGORIES = "all";

const outboundHref = (v: ClientPerkVendor) =>
  v.website ?? v.link?.href ?? (v.email ? `mailto:${v.email}` : undefined);
const vendorCount = (n: number) => `${n} ${n === 1 ? "vendor" : "vendors"}`;

function PromoCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  return (
    <span className="jx-code">
      <span className="jx-code-label">Promo code</span>
      <code>{code}</code>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
          } catch {
            setCopied(false);
          }
        }}
        aria-label={copied ? "Copied to clipboard" : `Copy promo code ${code}`}
      >
        {copied ? "Copied!" : "Copy"}
      </button>
    </span>
  );
}

function VendorRow({ vendor }: { vendor: ClientPerkVendor }) {
  const href = outboundHref(vendor);
  const isMail = href?.startsWith("mailto:");
  return (
    <div className="jxd-row" role="row">
      <span role="cell" className="jxd-vendor">
        <span className="jxd-img jx-thumb">
          {vendor.image ? (
            <Image src={vendor.image} alt={vendor.imageAlt ?? vendor.name} fill sizes="(max-width: 900px) 96px, 128px" quality={85} />
          ) : (
            <span className="jx-letter" aria-hidden>
              {vendor.name.trim().charAt(0).toUpperCase() || "V"}
            </span>
          )}
        </span>
        <span className="jxd-name">{vendor.name}</span>
      </span>
      <span role="cell" className="jxd-perk">
        <span className="ds-body">{vendor.description}</span>
        {vendor.details?.length ? (
          <ul className="jx-details">
            {vendor.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        ) : null}
        {href ? (
          <a
            href={href}
            className="ds-link"
            target={isMail ? undefined : "_blank"}
            rel={isMail ? undefined : "noopener noreferrer"}
          >
            {isMail ? "Email" : "Visit"} ↗
          </a>
        ) : null}
      </span>
      <span role="cell">
        {vendor.code ? <PromoCode code={vendor.code} /> : <span className="jxd-none" aria-label="No code">—</span>}
      </span>
    </div>
  );
}

/** Vendor directory shown after the password: a ledger of vendors, their perk, and any promo code. */
export default function ClientPerksDirectory() {
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES);
  const isFiltered = selectedCategory !== ALL_CATEGORIES;

  // Marker above the bar: once it passes under the site header, the bar is stuck.
  const marker = useRef<HTMLDivElement>(null);
  const ledger = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const el = marker.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting), { rootMargin: "-94px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Changing category while scrolled down brings the first result back into view under the bar.
  const choose = (value: string) => {
    setSelectedCategory(value);
    if (stuck) {
      requestAnimationFrame(() => {
        const top = (ledger.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 200;
        window.scrollTo({ top, behavior: "smooth" });
      });
    }
  };

  const visibleCategories = useMemo(
    () =>
      isFiltered
        ? CLIENT_PERK_CATEGORIES.filter((c) => c.name === selectedCategory)
        : CLIENT_PERK_CATEGORIES,
    [isFiltered, selectedCategory],
  );

  return (
    <section className="ds ds-section jxd">
      <div className="ds-wrap">
        <div className="jxd-top">
          <div>
            <span className="ds-label">Client Perks</span>
            <h1 className="ds-display jx-title">Vendor Directory</h1>
          </div>
          <div className="jxd-top-side">
            <p className="ds-body">
              Curated discounts, promo codes, and exclusive offers from vendors we trust — available
              only to neu events clients.
            </p>
          </div>
        </div>

        <div ref={marker} aria-hidden style={{ height: 1 }} />
        <div className={`jxd-bar${stuck ? " is-stuck" : ""}`}>
          <div className="jxd-filter">
            <select
              className="jx-select"
              value={selectedCategory}
              onChange={(e) => choose(e.target.value)}
              aria-label="Filter by category"
            >
              <option value={ALL_CATEGORIES}>All categories</option>
              {CLIENT_PERK_CATEGORIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            {isFiltered ? (
              <button type="button" className="ds-link" onClick={() => choose(ALL_CATEGORIES)}>
                View all categories
              </button>
            ) : null}
          </div>
          <div className="jxd-row jxd-row--head" aria-hidden>
            <span className="ds-label">Vendor</span>
            <span className="ds-label">The Perk</span>
            <span className="ds-label">Code</span>
          </div>
        </div>

        <div className="jxd-ledger" role="table" aria-label="Vendor perks" ref={ledger}>
          <div className="jxd-sr" role="row">
            <span role="columnheader">Vendor</span>
            <span role="columnheader">The Perk</span>
            <span role="columnheader">Code</span>
          </div>
          {visibleCategories.map((category) => (
            <div key={category.name} role="rowgroup">
              <div className="jxd-cat" role="row">
                <span role="cell" className="ds-h3">
                  {category.name}
                </span>
                <span role="cell" className="ds-label">
                  {vendorCount(category.vendors.length)}
                </span>
              </div>
              {category.vendors.map((vendor) => (
                <VendorRow key={vendor.name} vendor={vendor} />
              ))}
            </div>
          ))}
        </div>

        <p className="jx-foot">
          Questions about a perk or need your discount code?{" "}
          <Link href="/contact" className="ds-inline">
            Contact your neu events planner
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
