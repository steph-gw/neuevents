"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT_SOCIAL_LINKS, SOCIAL_ICONS } from "@/components/SocialIcons";
import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  CONTACT_MAILING_ADDRESS,
  CONTACT_OFFICE_PHONE,
  CONTACT_OFFICE_PHONE_HREF,
} from "@/lib/contact-data";

function LegacyFooter() {
  return (
    <footer>
      <div className="footer-bottom">
        <p className="footer-copy">© {new Date().getFullYear()} neu events. All rights reserved.</p>

        <div className="footer-social">
          {CONTACT_SOCIAL_LINKS.map(({ label, href }) => {
            const Icon = SOCIAL_ICONS[label];
            return (
              <a
                key={label}
                href={href}
                className="footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <Icon size={18} strokeWidth={1.5} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}

/** Site footer: deep brown, logo with tagline, then Contact and Follow columns. */
function SiteFooter() {
  return (
    <footer className="ds fx">
      <div className="ds-wrap fx-grid">
        <div className="fx-brand">
          <Link href="/" aria-label="neu events home" className="fx-logo">
            <Image
              src="/images/logo.png"
              alt="neuevents logo - Naturally Elegant & Unforgettable"
              width={88}
              height={85}
            />
          </Link>
          <p className="fx-note">Naturally Elegant &amp; Unforgettable</p>
        </div>

        <div>
          <span className="ds-label fx-label">Contact</span>
          <div className="fx-list">
            <a href={CONTACT_OFFICE_PHONE_HREF}>{CONTACT_OFFICE_PHONE}</a>
            <a href={CONTACT_EMAIL_HREF}>{CONTACT_EMAIL}</a>
            <span>{CONTACT_MAILING_ADDRESS}</span>
          </div>
        </div>

        <div>
          <span className="ds-label fx-label">Follow</span>
          <div className="fx-social">
            {CONTACT_SOCIAL_LINKS.map(({ label, href }) => {
              const Icon = SOCIAL_ICONS[label];
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <Icon size={18} strokeWidth={1.4} />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="ds-wrap fx-bottom">
        <p className="fx-copy">© {new Date().getFullYear()} neu events. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const isLegacy = pathname.startsWith("/old_index");

  if (isLegacy) {
    return <LegacyFooter />;
  }

  return <SiteFooter />;
}
