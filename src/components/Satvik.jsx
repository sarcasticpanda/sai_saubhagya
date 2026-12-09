import { useRef } from 'react';
import { gsap, useGSAP, SplitText, REDUCED } from '../lib/gsapSetup';
import { satvik, waMessages } from '../content';
import { wa } from '../lib/links';
import FluidImage from './FluidImage';

/**
 * Now that the whole site is paper, this section can no longer signal itself
 * by inverting to light. It signals with green instead — a cool leaf-tinted
 * surface among all the warm ones, so you feel a different kind of cooking
 * before you have read a word.
 */
export default function Satvik() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (REDUCED) return;
      // autoSplit so the line boxes are re-measured once the webfont lands —
      // see the note in Story.jsx
      const split = SplitText.create('.satvik-head', {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1,
            stagger: 0.08,
            ease: 'lid',
            scrollTrigger: { trigger: '.satvik-head', start: 'top 82%' },
          }),
      });

      gsap.from('.satvik-point', {
        x: -28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'lid',
        scrollTrigger: { trigger: '.satvik-points', start: 'top 85%' },
      });

      gsap.fromTo(
        '.leaf-draw',
        { drawSVG: '0%' },
        {
          drawSVG: '100%',
          duration: 1.6,
          ease: 'serve',
          scrollTrigger: { trigger: root.current, start: 'top 70%' },
        }
      );

      return () => split.revert();
    },
    { scope: root }
  );

  return (
    <section id="satvik" ref={root} className="section relative overflow-hidden bg-[#EFF4E9]">
      {/* faint tulsi-leaf line art */}
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -right-16 top-10 h-72 w-72 opacity-25 sm:h-96 sm:w-96"
        fill="none"
      >
        <path
          className="leaf-draw"
          d="M200 380 C200 240 120 200 90 120 C170 130 200 60 200 20 C200 60 230 130 310 120 C280 200 200 240 200 380Z"
          stroke="#2E6B41"
          strokeWidth="1.5"
        />
        <path className="leaf-draw" d="M200 360 L200 60" stroke="#2E6B41" strokeWidth="1" />
      </svg>

      <div className="wrap satvik-layout relative">
        <div className="satvik-copy min-w-0">
          <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-leaf">{satvik.kicker}</p>
          <h2 className="satvik-head mt-5 display text-ink">
            {satvik.heading}
          </h2>
          <p className="mt-7 max-w-lg text-[15px] leading-relaxed text-ink2 sm:text-[17px]">{satvik.body}</p>
        </div>

        <figure className="satvik-visual relative min-w-0">
          <FluidImage
            src="/images/satvik-thali.jpg"
            alt="Illustrative vegetarian thali; vrat ingredients vary by order"
            motif="satvik"
            className="satvik-photo h-[22rem] sm:h-[32rem] lg:h-[34rem]"
          />
          <div className="absolute bottom-10 left-2 rounded-2xl bg-leaf px-5 py-4 text-paper shadow-xl sm:left-0 sm:px-6 sm:py-5">
            <p className="font-display text-2xl sm:text-3xl">No onion.</p>
            <p className="font-display text-2xl sm:text-3xl">No garlic.</p>
            <p className="mt-1.5 font-sans text-[10px] uppercase tracking-[0.14em] text-paper/80">
              Separate vessels, always
            </p>
          </div>
          <figcaption className="mt-3 text-right text-[11px] leading-relaxed text-ink2">
            Illustrative vegetarian meal; ask us about your vrat ingredients.
          </figcaption>
        </figure>

        <div className="satvik-details min-w-0">
          <ul className="satvik-points mt-10">
            {satvik.points.map((p) => (
              <li key={p} className="satvik-point flex items-start gap-4 border-t border-leaf/20 py-4 last:border-b">
                <span className="mt-2 block h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                <span className="text-[15px] leading-relaxed text-ink">{p}</span>
              </li>
            ))}
          </ul>

          <a href={wa(waMessages.satvik)} target="_blank" rel="noreferrer" className="btn btn-leaf mt-10">
            {satvik.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
