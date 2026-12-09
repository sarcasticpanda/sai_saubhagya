import { useRef } from 'react';
import { gsap, useGSAP, SplitText, REDUCED } from '../lib/gsapSetup';
import { story, business } from '../content';
import FluidImage from './FluidImage';

export default function Story() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (REDUCED) return;
      /* autoSplit + onSplit, not `new SplitText(...)`.
         The old call measured line breaks once, at mount — before the webfont
         had landed. When Instrument Sans finally arrived the text re-wrapped
         inside line boxes that had already been sized for the fallback, which
         is what was stranding "it." on a line of its own. autoSplit re-splits
         on font load and on resize, and onSplit rebuilds the tween each time. */
      const split = SplitText.create('.story-para', {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 105,
            opacity: 0,
            duration: 0.9,
            stagger: 0.035,
            ease: 'lid',
            scrollTrigger: { trigger: '.story-copy', start: 'top 80%' },
          }),
      });

      return () => split.revert();
    },
    { scope: root }
  );

  return (
    <section id="story" ref={root} className="section relative overflow-hidden bg-paper">
      <div className="wrap grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <figure className="relative">
          <FluidImage src="/images/sai-tiffin-carriers.jpg" alt="Sai Saubhagya steel tiffin carriers prepared for delivery" motif="kitchen" className="story-food-photo" />
          <figcaption className="mt-4 text-[12px] leading-relaxed text-ink2">
            Sai Saubhagya kitchen photography. {business.city} · since {business.since}.
          </figcaption>
        </figure>

        <div className="story-copy">
          <p className="eyebrow">{story.kicker}</p>
          <h2 className="mt-4 display text-[13vw] leading-[0.88] text-ink sm:text-[9vw] lg:text-[4.4vw]">
            {story.heading}
          </h2>

          <div className="mt-8 space-y-5">
            {story.paras.map((p, i) => (
              <p key={i} className="story-para max-w-xl text-[15px] leading-relaxed text-ink2 sm:text-[17px]">
                {p}
              </p>
            ))}
          </div>

          <p className="mt-9 font-display text-2xl italic text-brass">{story.signature}</p>
        </div>
      </div>
    </section>
  );
}
