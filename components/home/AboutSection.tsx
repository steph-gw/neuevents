import Image from "next/image";
import Link from "next/link";
import { HOME_ABOUT_TEAM } from "@/lib/about-data";

/** "About Us": the team photo in the hero's wide frame, the story in two columns beneath. */
export default function AboutSection() {
  const [lead, ...body] = HOME_ABOUT_TEAM.paragraphs;

  return (
    <section className="ds ds-section" id="team">
      <div className="ds-wrap">
        <header className="ds-head ds-head--center">
          <span className="ds-label">About Us</span>
          <h2 className="ds-h2">Meet the Team</h2>
        </header>

        <div className="ab-photo">
          <Image
            src={HOME_ABOUT_TEAM.image}
            alt={HOME_ABOUT_TEAM.imageAlt}
            fill
            sizes="(max-width: 900px) 100vw, 1168px"
            quality={90}
          />
        </div>
        <span className="ds-label ab-names">{HOME_ABOUT_TEAM.imageLabel}</span>

        <div className="ab-cols">
          <p className="ds-h3 ab-lead">{lead}</p>
          <div className="ab-body">
            {body.map((paragraph) => (
              <p key={paragraph} className="ds-body">
                {paragraph}
              </p>
            ))}
            <Link href="/about" className="ds-link">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
