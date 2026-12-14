import Image from "next/image";
import PackageContactButton from "@/components/services/PackageContactButton";
import { CELEBRATION_OF_LIFE } from "@/lib/services-data";

/** Celebrations of Life: a wide framed photo; the title and price on the left, the words on the right beneath it. */
export default function CelebrationOfLifeSection() {
  const feature = CELEBRATION_OF_LIFE;

  return (
    <section id="celebration-of-life" className="ds ds-section ds-section--paper cl">
      <div className="ds-wrap">
        <div className="cl-frame">
          <Image
            src={feature.image!}
            alt={feature.imageAlt ?? ""}
            fill
            sizes="(max-width: 900px) 100vw, 1168px"
            quality={90}
          />
        </div>
        <div className="ab-cols cl-cols">
          <div className="cl-head">
            <span className="ds-label">{feature.eyebrow}</span>
            <h2 className="ds-h2">{feature.title}</h2>
            <span className="ds-label cl-price">{feature.price}</span>
          </div>
          <div className="cl-body">
            {feature.paragraphs.map((paragraph) => (
              <p key={paragraph} className="ds-body">
                {paragraph}
              </p>
            ))}
            <PackageContactButton className="ds-btn" />
          </div>
        </div>
      </div>
    </section>
  );
}
