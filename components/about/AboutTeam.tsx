import Image from "next/image";
import { ABOUT_TEAM_MEMBERS } from "@/lib/about-data";

/** Our Team: portrait and bio side by side, swapping sides for each planner. Portraits share one size, cropped from the top. */
export default function AboutTeam() {
  return (
    <section className="ds ds-section at">
      <div className="ds-wrap">
        <header className="ds-head ds-head--center">
          <span className="ds-label">Our Team</span>
          <h2 className="ds-h2">Meet the Planners</h2>
        </header>

        <div className="at-list">
          {ABOUT_TEAM_MEMBERS.map((member, index) => (
            <article key={member.id} className={`at-item${index % 2 === 1 ? " at-item--rev" : ""}`}>
              <div className="at-img">
                <Image
                  src={member.image}
                  alt={member.imageAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 420px"
                  quality={90}
                />
              </div>

              <div className="at-text">
                <div className="at-name">
                  <h3 className="ds-h3">{member.name}</h3>
                  {member.credentials ? <span className="ds-label">{member.credentials}</span> : null}
                </div>
                <div className="at-bio">
                  {member.bio.map((paragraph) => (
                    <p key={paragraph} className="ds-body">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="at-contact">
                  {member.consult ? (
                    <a
                      href={member.consult.bookingUrl}
                      className="ds-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Book with {member.consult.displayName}
                    </a>
                  ) : null}
                  <a href={`mailto:${member.email}`} className="at-email">
                    {member.email}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
