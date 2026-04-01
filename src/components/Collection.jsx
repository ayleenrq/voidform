import './Collection.css';

export default function Collection() {
  return (
    <section className="collection" id="collection" aria-label="Collection section">
      {/* Header row */}
      <div className="collection__header">
        <div className="collection__header-left">
          <span className="collection__kicker reveal">Collection Highlight</span>
          <h2 className="collection__title reveal delay-1">
            The<br />
            <em>Dark</em><br />
            Matter
          </h2>
        </div>
        <div className="collection__header-right reveal delay-2">
          <p>A selection of sculptural pieces from the SS 2025 archive. Each garment is a deliberate study in weight, shadow, and form.</p>
          <a href="#" className="collection__header-link" data-hover>View Full Collection ↗</a>
        </div>
      </div>

      {/* Asymmetric image layout */}
      <div className="collection__grid">
        {/* Left: tall image */}
        <div className="collection__item collection__item--tall reveal-left">
          <div className="collection__img-wrap">
            <img src="/collection1.png" alt="Oversized black architectural coat, editorial" />
          </div>
          <div className="collection__caption">
            <div className="collection__caption-line" />
            <div className="collection__caption-text">
              <span className="collection__caption-num">01</span>
              <div>
                <p className="collection__caption-title">Void Coat</p>
                <p className="collection__caption-sub">Oversize — Black / S–XL</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: stacked */}
        <div className="collection__right-col">
          {/* Top: text block */}
          <div className="collection__text-block reveal delay-1">
            <p className="collection__text-accent">STATEMENT PIECE</p>
            <blockquote className="collection__quote">
              "Not clothing — architecture for the human form."
            </blockquote>
          </div>

          {/* Middle: small image */}
          <div className="collection__item collection__item--medium reveal delay-2">
            <div className="collection__img-wrap">
              <img src="/collection2.png" alt="White structured garment, angular fashion pose" />
            </div>
            <div className="collection__caption">
              <div className="collection__caption-line" />
              <div className="collection__caption-text">
                <span className="collection__caption-num">02</span>
                <div>
                  <p className="collection__caption-title">Axis Robe</p>
                  <p className="collection__caption-sub">Structured — White / XS–L</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom: label block */}
          <div className="collection__info-block reveal delay-3" data-dark>
            <span className="collection__info-num">03</span>
            <p className="collection__info-text">More pieces available in the full archive</p>
            <a href="#" className="collection__info-cta" data-hover>Archive →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
