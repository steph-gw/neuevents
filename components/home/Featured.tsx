import Image from "next/image";
import Link from "next/link";
import { FEATURED_WEDDINGS } from "@/lib/data";

type Featured = (typeof FEATURED_WEDDINGS)[number];

function Item({ item, sizes }: { item: Featured; sizes: string }) {
  const credit = "photoCredit" in item ? item.photoCredit : undefined;
  return (
    <article className="f-item">
      <Link href={item.href} className="f-img" aria-label={item.names}>
        <Image src={item.image} alt={item.alt} fill sizes={sizes} />
      </Link>
      <div className="f-caption">
        <Link href={item.href} className="ds-h3 f-name">
          {item.names}
        </Link>
        {credit ? (
          <span className="ds-credit">
            Photo{" "}
            <a href={credit.href} target="_blank" rel="noopener noreferrer">
              {credit.name}
            </a>
          </span>
        ) : null}
      </div>
    </article>
  );
}

/** "Featured Celebrations": weddings in portrait, events in landscape, captions set beneath. */
export default function Featured() {
  const weddings = FEATURED_WEDDINGS.slice(0, 3);
  const events = FEATURED_WEDDINGS.slice(3);

  return (
    <section className="ds ds-section" id="portfolio">
      <div className="ds-wrap">
        <header className="ds-head ds-head--center">
          <span className="ds-label">Featured Celebrations</span>
          <h2 className="ds-h2">The Neu Experience</h2>
        </header>

        <div className="f-group">
          <span className="ds-label f-group-label">Weddings</span>
          <div className="f-row f-row--portrait">
            {weddings.map((item) => (
              <Item
                key={item.names}
                item={item}
                sizes="(max-width: 900px) 100vw, 380px"
              />
            ))}
          </div>
        </div>

        <div className="f-group">
          <span className="ds-label f-group-label">Events</span>
          <div className="f-row f-row--landscape">
            {events.map((item) => (
              <Item
                key={item.names}
                item={item}
                sizes="(max-width: 900px) 100vw, 380px"
              />
            ))}
          </div>
        </div>

        <div className="f-cta">
          <Link href="/gallery" className="ds-link">
            View Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
