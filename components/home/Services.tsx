import Image from "next/image";
import Link from "next/link";
import { HOME_SERVICES } from "@/lib/data";
import { HOME_SERVICE_LEARN_MORE } from "@/lib/service-links";

/** "What We Offer": heading stays in place on warm paper while the four services scroll beside it. */
export default function Services() {
  return (
    <section className="ds ds-section ds-section--paper" id="services">
      <div className="ds-wrap d-grid">
        <div className="d-side">
          <header className="ds-head ds-head--left">
            <span className="ds-label">What We Offer</span>
            <h2 className="ds-h2">Our Services</h2>
          </header>
          <p className="ds-body d-intro">
            From weddings and corporate events to celebrations of life and
            travel resources — neu events brings thoughtful planning and
            seamless execution to every occasion.
          </p>
          <Link href="/services" className="ds-btn">
            Explore Our Services
          </Link>
        </div>

        <div className="d-list">
          {HOME_SERVICES.map((s, index) => {
            const credit = "photoCredit" in s ? s.photoCredit : undefined;
            return (
              <article key={s.titleLines.join("-")} className="d-item">
                <div className="d-img">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(max-width: 900px) 100vw, 220px"
                  />
                </div>
                <div className="d-text">
                  <h3 className="ds-h3">{s.titleLines.join(" ")}</h3>
                  <p className="ds-body">{s.description}</p>
                  <div className="d-foot">
                    <Link
                      href={HOME_SERVICE_LEARN_MORE[index]}
                      className="ds-link"
                    >
                      Learn More
                    </Link>
                    {credit ? (
                      <span className="ds-credit">
                        Photo{" "}
                        <a
                          href={credit.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {credit.name}
                        </a>
                      </span>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
