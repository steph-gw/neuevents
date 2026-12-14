"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import PackageContactButton from "@/components/services/PackageContactButton";
import { useInquiryModal } from "@/components/InquiryModal";
import { WEDDING_PACKAGES, type WeddingPackage } from "@/lib/services-data";

const priceOf = (p: WeddingPackage) => Number(p.price.replace(/[^\d]/g, ""));
/** Most expensive first. */
const PACKAGES = [...WEDDING_PACKAGES].sort((a, b) => priceOf(b) - priceOf(a));

/** Wedding Services: two tidy rows of same-size photos, every other one set a little lower; What's Included opens in a pop-up. */
export default function WeddingPackagesSection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<WeddingPackage | null>(null);
  const { openInquiry } = useInquiryModal();

  const show = (pkg: WeddingPackage) => {
    setOpen(pkg);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <section id="wedding-services" className="ds ds-section wp">
      <div className="ds-wrap">
        <header className="ds-head ds-head--center">
          <span className="ds-label">Wedding Services</span>
          <h2 className="ds-h2">Planning Packages for Every Couple</h2>
          <p className="ds-body ds-head-lead">
            No matter the size, every wedding deserves careful planning and attention. Let us bring
            you peace of mind on your big day, knowing that we&apos;re there to help with all of your
            details.
          </p>
        </header>

        <div className="wp-grid">
          {PACKAGES.map((pkg, index) => (
            <article key={pkg.id} className={`wp-item${index % 2 ? " wp-item--low" : ""}`}>
              <button
                type="button"
                className="wp-img"
                onClick={() => show(pkg)}
                aria-label={`${pkg.eyebrow}: what's included`}
              >
                {pkg.image ? (
                  <Image
                    src={pkg.image}
                    alt={pkg.imageAlt ?? ""}
                    fill
                    sizes="(max-width: 900px) 50vw, 360px"
                    quality={90}
                  />
                ) : null}
              </button>
              {pkg.photoCredit ? (
                <span className="ds-credit">
                  Photo{" "}
                  <a href={pkg.photoCredit.href} target="_blank" rel="noopener noreferrer">
                    {pkg.photoCredit.name}
                  </a>
                </span>
              ) : null}
              <span className="ds-label">{pkg.price}</span>
              <h3 className="ds-h3">{pkg.eyebrow}</h3>
              <p className="ds-body">{pkg.lead}</p>
              <button type="button" className="ds-link wp-inc-btn" onClick={() => show(pkg)}>
                What&apos;s Included
              </button>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        className="k-dialog wp-dialog"
        aria-labelledby="wp-dialog-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {open ? (
          <div className="wp-dialog-grid">
            {open.image ? (
              <div className="wp-dialog-img">
                <Image src={open.image} alt={open.imageAlt ?? ""} fill sizes="340px" />
              </div>
            ) : null}
            <div className="wp-dialog-body">
              <button type="button" className="k-close" onClick={close} aria-label="Close package">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
              <div className="wp-dialog-head">
                <span className="ds-label">{open.price}</span>
                <h3 className="ds-h3" id="wp-dialog-title">
                  {open.eyebrow}
                </h3>
                <p className="ds-body">{open.lead}</p>
                {open.intro ? <p className="ds-body wp-intro">{open.intro}</p> : null}
              </div>
              <div className="wp-dialog-inc">
                <span className="ds-label">What&apos;s Included</span>
                <ul className="tb-list">
                  {open.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {open.footnote ? <p className="ds-body wp-note">{open.footnote}</p> : null}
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
        ) : null}
      </dialog>
    </section>
  );
}
