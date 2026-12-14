import Image from "next/image";
import { GOVERNOR_MESSAGE as G } from "@/lib/data";

/** "Recognized Excellence": the state seal on a paper panel, the governor's message beside it. */
export default function Awards() {
  return (
    <section className="ds ds-section" id="awards">
      <div className="ds-wrap rx">
        <div className="rx-seal">
          <Image src={G.image} alt={G.imageAlt} width={180} height={180} />
        </div>
        <div className="rx-text">
          <header className="ds-head ds-head--left">
            <span className="ds-label">Recognized Excellence</span>
            <h2 className="ds-h2">A Special Message from Governor Josh Green, M.D.</h2>
          </header>
          <span className="ds-label rx-meta">
            Presented to {G.presentedTo} · {G.date}
          </span>
          <p className="ds-body">{G.message}</p>
          <Image src={G.signature} alt={G.signatureAlt} width={254} height={98} className="rx-sign" />
        </div>
      </div>
    </section>
  );
}
