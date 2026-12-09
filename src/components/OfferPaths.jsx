import { offerPaths } from '../content';
import FluidImage from './FluidImage';

const visuals = [
  { src: '/images/regular-tiffin-serving.jpg', motif: 'tiffin', alt: 'Single daily meal with roti, rice, dal, sabzi and salad' },
  { src: '/images/bulk-packed-meals-serving.jpg', motif: 'catering', alt: 'Multiple packed vegetarian meals prepared as a gathering serving example' },
  { src: '/images/satvik-thali.jpg', motif: 'satvik', alt: 'Illustrative vegetarian thali, not a specific vrat meal' },
];

export default function OfferPaths() {
  return (
    <section id="ways-to-order" className="section bg-paper">
      <div className="wrap">
        <div className="offer-intro grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h2 className="offer-heading max-w-5xl display text-[12vw] leading-[0.88] text-ink sm:text-[8vw] lg:text-[5vw]">
              {offerPaths.heading}
            </h2>
          </div>
          <p className="max-w-lg text-[17px] leading-relaxed text-ink2 sm:text-[20px]">{offerPaths.intro}</p>
        </div>

        <div className="offer-grid mt-11 grid-flow-dense sm:mt-14">
          {offerPaths.items.map((path, index) => (
            <a
              key={path.id}
              href={path.href}
              className={`offer-tile offer-tile--${path.id} group`}
            >
              <div className="offer-feature-visual min-w-0">
                <FluidImage {...visuals[index]} className="offer-fluid" />
              </div>
              <div className="offer-feature-copy relative z-10">
                <h3>{path.title}</h3>
                <p>{path.description}</p>
                <span className="offer-feature-highlight">{path.highlight}</span>
                <span className="offer-feature-action inline-flex items-center gap-3 font-sans text-[12px] font-semibold uppercase tracking-[0.13em] text-marigold">
                  {path.action} <span aria-hidden="true" className="offer-feature-arrow">&rarr;</span>
                </span>
              </div>
            </a>
          ))}
        </div>
        <p className="offer-photo-note mt-5 text-right text-[12px] text-muted">These service images are serving examples. Your dishes and packing may vary by order.</p>
      </div>
    </section>
  );
}
