import { useState } from 'react';
import { gallery } from '../content';

export default function Gallery() {
  const [active, setActive] = useState('All');
  const visibleItems = active === 'All'
    ? gallery.items
    : gallery.items.filter((item) => item.tag === active);

  return (
    <section id="gallery" className="section bg-paper" aria-labelledby="gallery-heading">
      <div className="wrap">
        <div className="gallery-head">
          <h2 id="gallery-heading" className="display text-ink">{gallery.heading}</h2>
          <p>{gallery.intro}</p>
        </div>

        <div className="gallery-filters" role="group" aria-label="Filter food photos">
          {gallery.filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className="gallery-filter"
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="gallery-grid" aria-live="polite">
          {visibleItems.map((item) => (
            <figure className="g-item" key={item.src}>
              <a className="gallery-image-link" href={item.src} target="_blank" rel="noreferrer" aria-label={`Open ${item.caption} photo`}>
                <img className="gallery-image" src={item.src} alt={item.caption} loading="lazy" decoding="async" />
              </a>
              <figcaption className="gallery-caption">
                <span>{item.tag}</span>
                <p>{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
