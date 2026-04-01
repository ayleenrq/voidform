import './ClosingVisual.css';

export default function ClosingVisual() {
  return (
    <section className="closing" aria-label="Closing visual section">
      <div className="closing__image-wrap">
        <img src="/closing_wide.png" alt="Group of five models in avant-garde couture, editorial closing" />

        {/* Overlay text — big display */}
        <div className="closing__overlay">
          <div className="closing__overlay-top">
            <span className="closing__overlay-issue">Issue No. 07</span>
            <span className="closing__overlay-divider">—</span>
            <span className="closing__overlay-label">VOIDFORM</span>
          </div>

          <h2 className="closing__display-text" aria-label="L'ABSENCE">
            L'ABSENCE
          </h2>

          <p className="closing__sub">
            The most powerful presence is silence.
          </p>
        </div>
      </div>
    </section>
  );
}
