"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const ACCESS_FEATURES = [
  {
    label: "Vendor Discounts",
    image: "/images/client-perks/linens.png",
    imageAlt: "Elegant event table setting with blush linens and florals",
  },
  {
    label: "Promo Codes",
    image: "/images/client-perks/flashlab.png",
    imageAlt: "FlashLab photo booth at an outdoor event",
  },
  {
    label: "Exclusive Offers",
    image: "/images/client-perks/porsche.png",
    imageAlt: "White Porsche convertible rental",
  },
  {
    label: "Hawai'i Partners",
    image: "/images/client-perks/canoe-cooler.jpg",
    imageAlt: "Canoe cooler from The Nalu Collective",
  },
] as const;

type Props = {
  children: React.ReactNode;
};

export default function ClientPerksGate({ children }: Props) {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const attemptAuth = async () => {
    if (submitting) return;

    setSubmitting(true);
    setError(false);

    try {
      const response = await fetch("/api/client-perks/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: password.trim() }),
      });

      if (response.ok) {
        setAuthed(true);
        return;
      }

      setError(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (!authed) {
    return (
      <section className="ds ds-section jxb-gate">
        <div className="ds-wrap jxb-gate-grid">
          <div className="jxb-gate-text">
            <span className="ds-label">Client Access</span>
            <h1 className="ds-display jx-title">Exclusive Perks</h1>
            <p className="ds-body">
              Exclusive discounts and offers from our trusted vendor partners across Hawai&apos;i —
              reserved for current neu events clients.
            </p>

            <form
              className="jx-form"
              onSubmit={(e) => {
                e.preventDefault();
                void attemptAuth();
              }}
            >
              <label className="ds-label" htmlFor="client-password">
                Password
              </label>
              <input
                id="client-password"
                type="password"
                className="jx-input"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                autoComplete="off"
                placeholder="Enter your client password"
                disabled={submitting}
                required
              />
              {error ? (
                <p className="jx-error" role="alert">
                  Incorrect password. Please try again.
                </p>
              ) : null}
              <button type="submit" className="ds-btn" disabled={submitting}>
                {submitting ? "Checking…" : "Get Access"}
              </button>
            </form>

            <p className="jx-hint">
              Password provided by your neu events planner.{" "}
              <Link href="/contact" className="ds-inline">
                Need help?
              </Link>
            </p>
          </div>

          <div className="jxb-tiles" aria-hidden="true">
            {ACCESS_FEATURES.map(({ label, image, imageAlt }) => (
              <figure key={label}>
                <span className="jxb-tile-img">
                  <Image src={image} alt={imageAlt} fill sizes="(max-width: 900px) 45vw, 340px" quality={90} />
                </span>
                <figcaption className="ds-label">{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return children;
}
