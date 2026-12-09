import { useRef } from 'react';
import { gsap, useGSAP, SplitText, REDUCED } from '../lib/gsapSetup';
import { tiffin, waMessages } from '../content';
import { wa } from '../lib/links';

export default function Tiffin() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (REDUCED) return;
      // autoSplit so the line boxes are re-measured once the webfont lands —
      // see the note in Story.jsx
      const split = SplitText.create('.tiffin-head', {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1,
            stagger: 0.07,
            ease: 'lid',
            scrollTrigger: { trigger: '.tiffin-head', start: 'top 82%' },
          }),
      });

      gsap.from('.tier-row', {
        x: -40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'lid',
        scrollTrigger: { trigger: '.tier-list', start: 'top 80%' },
      });

      return () => split.revert();
    },
    { scope: root }
  );

  return (
    <section id="tiffin" ref={root} className="tiffin-section relative">
      <div className="wrap">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          {/* left: the number */}
          <div>
            <p className="eyebrow">The daily tiffin</p>
            <h2 className="tiffin-head mt-5 display text-[13vw] leading-[0.86] text-ink sm:text-[9vw] lg:text-[5.4vw]">
              {tiffin.heading}
            </h2>

            <div className="price-tag mt-7 flex items-end gap-5">
              <p className="display text-[26vw] leading-[0.72] text-marigold sm:text-[18vw] lg:text-[11vw]">
                <span className="align-top text-[0.42em]">₹</span>
                <span className="price-num">80</span>
              </p>
              <p className="mb-4 max-w-[9rem] font-sans text-[11px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                {tiffin.priceNote}
              </p>
            </div>

            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink2 sm:text-[17px]">{tiffin.intro}</p>

            <a href={wa(waMessages.tiffin)} target="_blank" rel="noreferrer" className="btn btn-fill mt-6">
              Start a daily tiffin
            </a>
          </div>

          {/* right: what is inside, as stacked tiers */}
          <div className="tier-list lg:pt-10">
            <h3 className="font-display text-[clamp(2.7rem,4.7vw,5.2rem)] leading-none text-ink">Inside the dabba</h3>
            <ul className="mt-5 border-t border-ink/30">
              {tiffin.tiers.map((t, i) => (
                <li
                  key={t.name}
                  className="tier-row group relative grid grid-cols-[3.5rem_minmax(0,1fr)] gap-3 border-b border-line py-5 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-6"
                >
                  <span className="font-display text-[3.3rem] leading-[0.85] text-brass/45 sm:text-[4.4rem]">0{i + 1}</span>
                  <div className="flex-1">
                    <h4 className="font-display text-[2.4rem] leading-none text-ink sm:text-[3.1rem]">{t.name}</h4>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink2 sm:text-[17px]">{t.items}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
