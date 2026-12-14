import { ABOUT_PHILOSOPHY_QUOTE, HOME_ABOUT_TEAM } from "@/lib/about-data";

const QUOTE_FOLLOWUP = [HOME_ABOUT_TEAM.paragraphs[1], HOME_ABOUT_TEAM.paragraphs[3]] as const;

/** The quote: one dark, quiet band; the quote centred in cream, the follow-up left-aligned beneath it. */
export default function AboutQuote() {
  return (
    <section className="ds ds-section aq">
      <div className="ds-wrap aq-inner">
        <blockquote className="ds-h2 aq-quote">{ABOUT_PHILOSOPHY_QUOTE}</blockquote>
        <div className="aq-rule" aria-hidden />
        <div className="aq-body">
          {QUOTE_FOLLOWUP.map((paragraph) => (
            <p key={paragraph} className="ds-body">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
