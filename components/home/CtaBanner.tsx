import Image from "next/image";
import Link from "next/link";

type Props = {
  showInquiry?: boolean;
};

/** "Your Story Begins Here": photo fills one half, the invitation sits on warm paper in the other. */
export default function CtaBanner({ showInquiry = true }: Props) {
  return (
    <section className="ds cx">
      <div className="cx-img">
        <Image
          src="/images/cta/coastal-kiss-bw.webp"
          alt="Bride and groom kissing on a coastal walkway at sunset in Hawaii"
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
        />
      </div>
      <div className="cx-text">
        <div className="cx-copy">
          <span className="ds-label">Your Story Begins Here</span>
          <h2 className="ds-h2">Ready to Start Planning Together?</h2>
          <p className="ds-body">
            We take on a select number of projects each year — weddings, events, celebrations of
            life, and destination travel — so every client receives our complete attention and
            care.
          </p>
          {showInquiry ? (
            <Link href="/contact" className="ds-btn">
              Send an Inquiry
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
