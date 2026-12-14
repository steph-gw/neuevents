import Image from "next/image";
import { ABOUT_GROUP_PHOTO, ABOUT_PRESS_LOGOS, HOME_ABOUT_TEAM } from "@/lib/about-data";

/** Who We Are: the words open the page, then the team photo runs edge to edge, with the press logos in grey beneath. */
export default function AboutHero() {
  const [lead] = HOME_ABOUT_TEAM.paragraphs;

  return (
    <section className="ds ah">
      <div className="ds-wrap ah-top">
        <div>
          <span className="ds-label">Who We Are</span>
          <h1 className="ds-display ah-title">It&apos;s Personal</h1>
        </div>
        <p className="ds-body">{lead}</p>
      </div>

      <div className="ah-band">
        <Image
          src={ABOUT_GROUP_PHOTO.image}
          alt={ABOUT_GROUP_PHOTO.imageAlt}
          fill
          priority
          sizes="100vw"
          quality={90}
        />
      </div>

      <div className="ds-wrap ah-foot">
        <p className="ds-credit">{ABOUT_GROUP_PHOTO.caption}</p>
        <div className="ah-logos">
          {ABOUT_PRESS_LOGOS.map((logo) => (
            <a
              key={logo.name}
              href={logo.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={logo.name}
            >
              <Image
                src={logo.image}
                alt=""
                width={logo.width}
                height={logo.height}
                style={{ height: logo.displayHeight, width: "auto" }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
