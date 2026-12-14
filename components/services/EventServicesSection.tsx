"use client";

import Image from "next/image";
import { useRef } from "react";
import PackageContactButton from "@/components/services/PackageContactButton";
import { useInquiryModal } from "@/components/InquiryModal";
import {
  EVENT_PAST_CLIENTS,
  EVENT_SERVICES_INTRO,
  EVENT_SERVICE_FEATURES,
  type ServiceFeature,
} from "@/lib/services-data";

const titleOf = (f: { title: string; titleEm?: string }) => (f.titleEm ? `${f.title} ${f.titleEm}` : f.title);

function Credit({ feature }: { feature: ServiceFeature }) {
  if (!feature.photoCredit) return null;
  return (
    <span className="ds-credit">
      Photo{" "}
      <a href={feature.photoCredit.href} target="_blank" rel="noopener noreferrer">
        {feature.photoCredit.name}
      </a>
    </span>
  );
}

/** Event Services: one deep-brown band. Planning leads with a wide photo, design and production follow as a pair, and past clients drift slowly past. */
export default function EventServicesSection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { openInquiry } = useInquiryModal();
  const planning = EVENT_SERVICE_FEATURES.find((f) => f.id === "event-planning");
  const pair = EVENT_SERVICE_FEATURES.filter((f) => f.id !== "event-planning");
  if (!planning) return null;
  const close = () => dialog.current?.close();

  return (
    <>
      <section id="event-services" className="ds ds-section ev">
        <div className="ds-wrap">
          <div className="ev-top">
            <div>
              <span className="ds-label">Event Services</span>
              <h2 className="ds-h2">{titleOf(EVENT_SERVICES_INTRO)}</h2>
            </div>
            <p className="ds-body">{EVENT_SERVICES_INTRO.lead}</p>
          </div>

          <div className="ev-wide">
            <Image
              src={planning.image}
              alt={planning.imageAlt}
              fill
              sizes="(max-width: 900px) 100vw, 1168px"
              quality={90}
            />
          </div>
          <Credit feature={planning} />
          <div className="ev-lead">
            <div className="ev-lead-head">
              <span className="ds-label">{planning.eyebrow}</span>
              <h3 className="ds-h3">{titleOf(planning)}</h3>
            </div>
            <div className="ev-lead-text">
              {planning.paragraphs.map((p) => (
                <p key={p} className="ds-body">
                  {p}
                </p>
              ))}
              <div className="ev-actions">
                <PackageContactButton className="ds-btn ev-btn" />
                {planning.bullets?.length ? (
                  <button type="button" className="ds-link" onClick={() => dialog.current?.showModal()}>
                    What&apos;s Included
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          <div className="ev-pair">
            {pair.map((f) => (
              <article key={f.id} className="ev-item">
                <div className="ev-img">
                  <Image src={f.image} alt={f.imageAlt} fill sizes="(max-width: 900px) 100vw, 560px" quality={90} />
                </div>
                <Credit feature={f} />
                <span className="ds-label">{f.eyebrow}</span>
                <h3 className="ds-h3">{titleOf(f)}</h3>
                {f.paragraphs.map((p) => (
                  <p key={p} className="ds-body">
                    {p}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>

        <div className="ev-clients">
          <span className="ds-label">Past Clients</span>
          <div className="ix-viewport">
            <div className="ix-track ev-track">
              {[...EVENT_PAST_CLIENTS, ...EVENT_PAST_CLIENTS].map((c, i) => (
                <span key={`${c}-${i}`} aria-hidden={i >= EVENT_PAST_CLIENTS.length}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Kept outside the dark band so the pop-up uses the normal light text colours. */}
      <div className="ds">
        <dialog
          ref={dialog}
          className="k-dialog wp-dialog"
          aria-labelledby="ev-dialog-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="wp-dialog-grid">
            <div className="wp-dialog-img">
              <Image src={planning.image} alt={planning.imageAlt} fill sizes="400px" />
            </div>
            <div className="wp-dialog-body">
              <button type="button" className="k-close" onClick={close} aria-label="Close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
              <div className="wp-dialog-head">
                <span className="ds-label">{planning.eyebrow}</span>
                <h3 className="ds-h3" id="ev-dialog-title">
                  {titleOf(planning)}
                </h3>
              </div>
              <div className="wp-dialog-inc">
                <span className="ds-label">What&apos;s Included</span>
                <ul className="tb-list">
                  {planning.bullets?.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
              <div className="wp-dialog-actions">
                <PackageContactButton className="ds-btn" />
                <button
                  type="button"
                  className="ds-link"
                  onClick={() => {
                    close();
                    openInquiry();
                  }}
                >
                  Contact us for additional information
                </button>
              </div>
            </div>
          </div>
        </dialog>
      </div>
    </>
  );
}
