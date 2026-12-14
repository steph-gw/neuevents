"use client";

import { useRef, useState } from "react";
import HOME_TESTIMONIALS from "@/lib/home-testimonials-data";

type Review = (typeof HOME_TESTIMONIALS)[number];
const pad = (n: number) => String(n).padStart(2, "0");

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden>
      <path d={dir === "prev" ? "M19 12H5M11 6l-6 6 6 6" : "M5 12h14M13 6l6 6-6 6"} />
    </svg>
  );
}

/** "Kind Words": a row of pull quotes that scrolls sideways; each opens its full review in a dialog. */
export default function HomeTestimonials() {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Review | null>(null);

  const move = (d: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".k-card");
    el.scrollBy({ left: d * ((card?.offsetWidth ?? 400) + 32), behavior: "smooth" });
  };

  const show = (r: Review) => {
    setOpen(r);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <section className="ds ds-section ds-section--paper" id="testimonials">
      <div className="ds-wrap k-head">
        <header className="ds-head ds-head--left">
          <span className="ds-label">Kind Words</span>
          <h2 className="ds-h2">What Our Clients Say</h2>
        </header>
        <div className="k-arrows">
          <button type="button" className="k-arrow" onClick={() => move(-1)} aria-label="Previous reviews">
            <Arrow dir="prev" />
          </button>
          <button type="button" className="k-arrow" onClick={() => move(1)} aria-label="Next reviews">
            <Arrow dir="next" />
          </button>
        </div>
      </div>

      <div className="k-track" ref={track}>
        {HOME_TESTIMONIALS.map((r, n) => (
          <figure key={r.author} className="k-card">
            <span className="k-num">{pad(n + 1)}</span>
            <blockquote className="ds-h3">&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption className="k-foot">
              <span className="ds-label">{r.author}</span>
              <button type="button" className="ds-link" onClick={() => show(r)}>
                Read full review
              </button>
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="k-dialog"
        aria-labelledby="k-dialog-title"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {open ? (
          <div className="k-dialog-inner">
            <button type="button" className="k-close" onClick={close} aria-label="Close review">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            <span className="ds-label">Kind Words</span>
            <h3 className="ds-h3" id="k-dialog-title">
              {open.author}
            </h3>
            <div className="k-full">
              {open.text
                .split("\n\n")
                .filter(Boolean)
                .map((para, i) => (
                  <p key={i} className="ds-body">
                    {para}
                  </p>
                ))}
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
