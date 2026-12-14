/** Design Tip: a wide Cloud Dancer swatch with the colour's name, its codes listed beside the words. */
export default function DesignTip() {
  return (
    <section className="ds ds-section pt" id="design-tip">
      <div className="ds-wrap">
        <header className="ds-head ds-head--left">
          <span className="ds-label">Design Tip</span>
          <h2 className="ds-h2">Pantone Color of the Year 2026</h2>
        </header>
        <div className="pt-swatch">
          <span className="ds-display">Cloud Dancer</span>
        </div>
        <div className="pt-row">
          <dl className="pt-specs">
            <div>
              <dt className="ds-label">Pantone</dt>
              <dd>11-4201</dd>
            </div>
            <div>
              <dt className="ds-label">Hex</dt>
              <dd>#F0EEE9</dd>
            </div>
            <div>
              <dt className="ds-label">RGB</dt>
              <dd>240, 238, 233</dd>
            </div>
          </dl>
          <div className="ds-prose">
            <p className="ds-body">
              Pantone, the universal language of color design, has announced their 2026 Color of the
              Year: <strong>Cloud Dancer (PANTONE 11-4201)</strong> — a shade of airy off-white that
              encourages serenity, relaxation, and focus.
            </p>
            <p className="ds-body">
              The Pantone Color of the Year often makes its way into wedding design and décor. For
              articles on this year and previous years,{" "}
              <a
                href="https://www.pantone.com/articles/color-of-the-year"
                className="ds-inline"
                target="_blank"
                rel="noopener noreferrer"
              >
                visit pantone.com →
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
