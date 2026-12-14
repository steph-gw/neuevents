"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { TIP_TALKS, type TipTalk } from "@/lib/tips-ideas-tip-talks-data";

const num = (i: number) => String(i + 1).padStart(2, "0");

function TipBody({ tip }: { tip: TipTalk }) {
  return (
    <div className="tb">
      {tip.intro ? <p className="ds-body">{tip.intro}</p> : null}
      {tip.paragraphs?.map((p) => (
        <p key={p} className="ds-body">
          {p}
        </p>
      ))}
      {tip.bullets ? (
        <ul className="tb-list">
          {tip.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      ) : null}
      {tip.sections?.map((s) => (
        <div key={s.label} className="tb-group">
          <span className="ds-label">{s.label}</span>
          <ul className="tb-list">
            {s.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ))}
      {tip.closing ? <p className="ds-body tb-closing">{tip.closing}</p> : null}
    </div>
  );
}

/** Tip Talks: the tip titles stay in place on the left as a contents list; the tips read on the right. */
export default function TipTalks() {
  // Gold-highlight the contents entry for whichever tip is in the middle band of the screen.
  const [active, setActive] = useState(TIP_TALKS[0]?.id);
  useEffect(() => {
    const items = TIP_TALKS.map((t) => document.getElementById(`tip-${t.id}`)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id.replace("tip-", ""));
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="ds ds-section tt" id="tip-talks">
      <div className="ds-wrap tt-grid">
        <aside className="tt-side">
          <header className="ds-head ds-head--left">
            <span className="ds-label">Tip Talks</span>
            <h2 className="ds-h2">Bite-Sized Planning Tips</h2>
            <p className="ds-body ds-head-lead">
              Our bite-sized series of wedding &amp; event planning tips to make your celebration
              unforgettable.
            </p>
          </header>
          <ol className="tt-toc">
            {TIP_TALKS.map((t, i) => (
              <li key={t.id}>
                <a href={`#tip-${t.id}`} aria-current={active === t.id ? "true" : undefined}>
                  <span className="ds-label">{num(i)}</span>
                  <span>{t.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </aside>
        <div className="tt-list">
          {TIP_TALKS.map((t, i) => (
            <article key={t.id} id={`tip-${t.id}`} className="tt-item">
              <div className="tt-img">
                <Image
                  src={t.image}
                  alt={t.imageAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 680px"
                  style={t.id === "pets" ? { objectPosition: "center 70%" } : undefined}
                />
              </div>
              {t.photoCredit ? (
                <span className="ds-credit">
                  Photo{" "}
                  <a href={t.photoCredit.href} target="_blank" rel="noopener noreferrer">
                    {t.photoCredit.name}
                  </a>
                </span>
              ) : null}
              <span className="ds-label">{num(i)}</span>
              <h3 className="ds-h3">{t.title}</h3>
              <TipBody tip={t} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
