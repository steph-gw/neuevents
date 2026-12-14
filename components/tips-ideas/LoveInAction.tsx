"use client";

import Image from "next/image";
import { useRef } from "react";
import { NONPROFIT_TILES } from "@/lib/tips-ideas-nonprofits-data";

/** Love in Action: heading and words across the top; one row of non-profits you move with arrows, like Kind Words. */
export default function LoveInAction() {
  const track = useRef<HTMLDivElement>(null);
  const move = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>(".lv-card");
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <section className="ds ds-section ds-section--paper lv" id="love-in-action">
      <div className="ds-wrap">
        <div className="lv-top">
          <div className="lv-head">
            <header className="ds-head ds-head--left">
              <span className="ds-label">Love in Action</span>
              <h2 className="ds-h2">A Thoughtful Favor Alternative</h2>
            </header>
            <div className="k-arrows">
              <button type="button" className="k-arrow" onClick={() => move(-1)} aria-label="Previous non-profits">
                ←
              </button>
              <button type="button" className="k-arrow" onClick={() => move(1)} aria-label="Next non-profits">
                →
              </button>
            </div>
          </div>
          <div className="ds-prose">
            <p className="ds-body">
              We love favors — those thoughtful gifts from a host to a guest, often found at each
              place setting. They add to the tabletop décor and let guests know their attendance is
              appreciated.
            </p>
            <p className="ds-body">
              In lieu of a favor, consider a donation to a non-profit organization that aligns with
              your values and interests. Donations could also be done <em>in addition to</em>{" "}
              giving favors.
            </p>
            <p className="ds-body">
              Here are some Hawai&apos;i-based non-profits — some of which we have been blessed to
              work with — that would gratefully accept your support:
            </p>
          </div>
        </div>
      </div>
      <div className="lv-track" ref={track}>
        {NONPROFIT_TILES.map((t) => (
          <a key={t.id} href={t.href} target="_blank" rel="noopener noreferrer" className="lv-card">
            <div className="lv-img">
              <Image src={t.image} alt={t.imageAlt} fill sizes="300px" />
            </div>
            <span className="ds-label">{t.categoryTag}</span>
            <span className="ds-h3 lv-name">{t.name}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
