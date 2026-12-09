import { useRef } from 'react';
import { gsap, useGSAP, REDUCED } from '../lib/gsapSetup';
import { hero, waMessages } from '../content';
import { wa } from '../lib/links';
import FluidImage from './FluidImage';
import heroTiffin from '../assets/hero-tiffin-serving.jpg';

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (REDUCED) return;
      const tl = gsap.timeline({ defaults: { ease: 'lid' } });

      tl.from('.hero-line', { yPercent: 18, opacity: 0, duration: 0.65, stagger: 0.08 })
        .from('.hero-sub', { y: 12, opacity: 0, duration: 0.5 }, 0.18)
        .from('.hero-cta', { y: 10, opacity: 0, duration: 0.46, stagger: 0.08 }, 0.32)
        .from('.hero-food-stage', { y: 24, scale: 0.96, opacity: 0, duration: 0.85 }, 0.08);

    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className="hero-section relative overflow-hidden">
      <div className="hero-layout relative">
        <figure className="hero-food-stage">
          <FluidImage src={heroTiffin} alt="Steel tiffin carriers with fresh roti, rice, dal, sabzi and salad from the Sai Saubhagya kitchen" motif="tiffin" className="hero-food-photo" priority />
          <figcaption className="sr-only">Packed fresh in our kitchen</figcaption>
        </figure>

        <div className="hero-copy">
          <div className="hero-copy-main">
            <h1 className="display text-ink">
              <span className="hero-line block text-ink">{hero.line1}</span>
              <span className="hero-line block italic text-marigold">{hero.line2}</span>
            </h1>
            <p className="hero-sub max-w-xl text-ink2">{hero.sub}</p>
            <div className="hero-actions flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href={wa(waMessages.tiffin)} target="_blank" rel="noreferrer" className="hero-cta btn btn-fill">Start a daily tiffin</a>
              <a href="#menu" className="hero-cta hero-menu-link">See food &amp; prices <span aria-hidden="true">&rarr;</span></a>
            </div>
          </div>
          <div className="hero-bottom">
            <p className="hero-tenure"><strong>6+</strong><span>years of serving<br />Lucknow from one<br />family kitchen</span></p>
            <div className="hero-rounds" aria-label="Daily cooking rounds">
              <p><span>First round:</span><strong>12:30 pm</strong></p>
              <p><span>Second round:</span><strong>7:30 pm</strong></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
