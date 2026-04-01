import './EditorialStory.css';

export default function EditorialStory() {
  return (
    <section className="story" aria-label="Editorial story section">
      <div className="story__kicker">
        <span className="story__kicker-label reveal">Editorial — The Duality Study</span>
        <div className="divider" />
      </div>

      <div className="story__inner">
        {/* Image: right-offset */}
        <div className="story__image-block reveal-right delay-1">
          <img src="/story_editorial.png" alt="Two models in contrasting couture, editorial fashion" />
          <div className="story__image-num" aria-hidden="true">
            <span>IV</span>
          </div>
        </div>

        {/* Left: floating text */}
        <div className="story__text-block">
          <h2 className="story__headline reveal">
            Between<br />
            <span className="story__headline-light">Two</span><br />
            Shores
          </h2>

          <div className="story__body reveal delay-2">
            <p className="story__intro-text">
              Light and shadow cannot exist without one another.
              This editorial explores that fundamental tension
              through composition, garment, and gaze.
            </p>

            <div className="story__pull-quote">
              <span className="story__pq-mark">&ldquo;</span>
              <p>The act of getting dressed is the act of defining space around yourself.</p>
            </div>

            <div className="story__meta-row">
              <div>
                <p className="story__meta-label">Photography</p>
                <p className="story__meta-value">Studio Obscura</p>
              </div>
              <div>
                <p className="story__meta-label">Styling</p>
                <p className="story__meta-value">Ines Marek</p>
              </div>
              <div>
                <p className="story__meta-label">Location</p>
                <p className="story__meta-value">Paris, 2025</p>
              </div>
            </div>
          </div>

          <a href="#" className="story__read-more reveal delay-3" data-hover>
            Full Story <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
