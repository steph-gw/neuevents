const SECTIONS = [
  { href: "#love-in-action", label: "Love in Action" },
  { href: "#design-tip", label: "Design Tip" },
  { href: "#tip-talks", label: "Tip Talks" },
];

/** Tips & Ideas opening: centred words, a hairline, and links to the page's three sections. */
export default function IdeasHero() {
  return (
    <section className="ds ti-hero">
      <div className="ds-wrap ti-hero-inner">
        <span className="ds-label">Tips &amp; Ideas</span>
        <h1 className="ds-display">Planning Inspiration</h1>
        <p className="ds-body ti-hero-lead">
          Bite-sized tips, design ideas, and thoughtful resources from the neu events team — to help
          make your celebration truly unforgettable.
        </p>
        <nav className="ti-hero-nav" aria-label="On this page">
          {SECTIONS.map((s) => (
            <a key={s.href} href={s.href} className="ds-link">
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
