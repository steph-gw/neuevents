import Image from "next/image";
import { TRAVEL_SERVICE_CARDS, type TravelServiceCard } from "@/lib/services-data";

function TravelLink({ card }: { card: TravelServiceCard }) {
  return (
    <a
      href={card.ctaHref}
      target="_blank"
      rel="noopener noreferrer"
      className="ds-btn ds-btn--outline"
    >
      {card.ctaLabel} ↗
    </a>
  );
}

/** Travel Services: hotels lead large on the left; activities and car rental stack beside them. */
export default function TravelServicesSection() {
  const [lead, ...rest] = TRAVEL_SERVICE_CARDS;

  return (
    <section id="travel-services" className="ds ds-section tv">
      <div className="ds-wrap">
        <header className="ds-head ds-head--center">
          <span className="ds-label">Travel Services</span>
          <h2 className="ds-h2">Resources for Your Guests &amp; Group</h2>
          <p className="ds-body ds-head-lead">
            From accommodations to activities, explore curated resources to help your guests and
            wedding party make the most of their time in Hawai&apos;i.
          </p>
        </header>

        <div className="tv-grid">
          <article className="tv-card">
            <div className="tv-img tv-img--lead">
              <Image
                src={lead.image}
                alt={lead.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 680px"
                quality={90}
              />
            </div>
            <span className="ds-label">{lead.eyebrow}</span>
            <h3 className="ds-h3">{lead.title}</h3>
            <p className="ds-body">{lead.description}</p>
            <TravelLink card={lead} />
          </article>
          <div className="tv-side">
            {rest.map((card) => (
              <article key={card.id} className="tv-card">
                <div className="tv-img">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 900px) 100vw, 440px"
                    quality={90}
                  />
                </div>
                <span className="ds-label">{card.eyebrow}</span>
                <h3 className="ds-h3">{card.title}</h3>
                <p className="ds-body">{card.description}</p>
                <TravelLink card={card} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
