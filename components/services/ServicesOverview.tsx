import Image from "next/image";
import { SERVICES_CATEGORIES } from "@/lib/services-data";

/** What We Offer: the title and lead on the left, vertically centred against a numbered list of the four services. */
export default function ServicesOverview() {
  return (
    <section className="ds ds-section so">
      <div className="ds-wrap so-grid">
        <div>
          <span className="ds-label">What We Offer</span>
          <h1 className="ds-display so-title">Our Services</h1>
          <p className="ds-body so-lead">
            From weddings and corporate events to celebrations of life and travel resources — neu
            events brings thoughtful planning and seamless execution to every occasion.
          </p>
        </div>
        <ol className="so-list">
          {SERVICES_CATEGORIES.map((category, index) => (
            <li key={category.anchor}>
              <a href={`#${category.anchor}`}>
                <span className="so-thumb">
                  <Image src={category.image} alt="" fill sizes="72px" />
                </span>
                <span className="ds-label">0{index + 1}</span>
                <span className="ds-h3">{category.titleLines.join(" ")}</span>
                <span aria-hidden>→</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
