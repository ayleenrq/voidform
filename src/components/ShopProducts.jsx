import { useState } from 'react';
import './ShopProducts.css';

// ── Static dummy products ────────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: '1',
    title: 'Void Coat',
    handle: 'void-coat',
    description: 'Oversize sculptural coat in heavyweight wool.',
    tags: ['outerwear', 'statement'],
    image: '/collection1.png',
    price: '$890',
    available: true,
  },
  {
    id: '2',
    title: 'Axis Robe',
    handle: 'axis-robe',
    description: 'Structured white robe with angular seam detailing.',
    tags: ['drape', 'architectural'],
    image: '/collection2.png',
    price: '$650',
    available: true,
  },
  {
    id: '3',
    title: 'Shadow Jacket',
    handle: 'shadow-jacket',
    description: 'Deconstructed blazer with asymmetric silhouette.',
    tags: ['tailoring', 'dark'],
    image: '/hero_model.png',
    price: '$720',
    available: false,
  },
  {
    id: '4',
    title: 'Absence Dress',
    handle: 'absence-dress',
    description: 'Floor-length draped dress in matte black silk.',
    tags: ['eveningwear', 'minimal'],
    image: '/about_portrait.png',
    price: '$1,200',
    available: true,
  },
];

// ── ProductCard ──────────────────────────────────────────────────────────────
function ProductCard({ product, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className={`product-card reveal delay-${Math.min(index + 1, 4)}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={product.title}
    >
      {/* Image */}
      <div className="product-card__img-wrap">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className={hovered ? 'product-card__img--zoomed' : ''}
          />
        ) : (
          <div className="product-card__img-placeholder" aria-hidden="true" />
        )}

        {/* Unavailable badge */}
        {!product.available && (
          <span className="product-card__badge">Sold Out</span>
        )}

        {/* Quick tags */}
        {product.tags?.length > 0 && (
          <div className="product-card__tags">
            {product.tags.slice(0, 2).map((t) => (
              <span key={t} className="product-card__tag">{t}</span>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="product-card__info">
        <div className="product-card__info-top">
          <span className="product-card__num">0{index + 1}</span>
          <h3 className="product-card__title">{product.title}</h3>
        </div>

        <p className="product-card__desc">
          {product.description?.slice(0, 80)}
          {product.description?.length > 80 ? '…' : ''}
        </p>

        <div className="product-card__footer">
          <span className="product-card__price">{product.price}</span>
          <button
            className={`product-card__cta ${!product.available ? 'product-card__cta--disabled' : ''}`}
            data-hover
            disabled={!product.available}
            aria-disabled={!product.available}
          >
            {product.available ? 'Shop ↗' : 'Sold Out'}
          </button>
        </div>
      </div>
    </article>
  );
}

// ── ShopProducts (main) ──────────────────────────────────────────────────────
export default function ShopProducts() {
  return (
    <section className="shop" id="shop" aria-label="Shop — Products">
      {/* Header */}
      <div className="shop__header">
        <div className="divider" />
        <div className="shop__header-inner">
          <div className="shop__header-left">
            <span className="shop__kicker reveal">Shop — The Archive</span>
            <h2 className="shop__title reveal delay-1">
              The<br />
              <em>Pieces</em>
            </h2>
          </div>
          <p className="shop__subtitle reveal delay-2">
            A curated selection from our current collection. Each piece is designed with intention.
          </p>
        </div>
      </div>

      {/* Product grid */}
      <div className="shop__grid">
        {PRODUCTS.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
}
