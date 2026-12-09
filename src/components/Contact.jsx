import { useRef } from 'react';
import { gsap, useGSAP, REDUCED } from '../lib/gsapSetup';
import { contact, business, waMessages } from '../content';
import { wa, tel } from '../lib/links';

export default function Contact() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (REDUCED) return;
      gsap.from('.contact-big', {
        yPercent: 30,
        opacity: 0,
        duration: 1.1,
        ease: 'lid',
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
      });
      gsap.from('.area-chip', {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'lid',
        scrollTrigger: { trigger: '.area-list', start: 'top 88%' },
      });
    },
    { scope: root }
  );

  return (
    <section id="contact" ref={root} className="section relative overflow-hidden bg-paper2">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,163,23,0.14),transparent_65%)]" />

      <div className="wrap relative">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="contact-big mt-4 display text-[14vw] leading-[0.86] text-ink sm:text-[10vw] lg:text-[5.2vw]">
              {contact.heading}
            </h2>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink2 sm:text-[17px]">{contact.body}</p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={wa(waMessages.general)} target="_blank" rel="noreferrer" className="btn btn-fill">
                <span>WhatsApp {business.whatsappLabel}</span>
              </a>
              <a href={tel(business.phoneAlt)} className="btn btn-ghost">
                Catering &amp; bulk · {business.phoneAltLabel}
              </a>
            </div>

            <div className="area-list mt-12">
              <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-muted">Where we deliver</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {contact.areas.map((a) => (
                  <li key={a} className="area-chip rounded-full border border-line bg-paper px-4 py-2 text-[13px] text-ink2">
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-4 max-w-md text-[13px] leading-relaxed text-muted">{contact.areasNote}</p>
            </div>
          </div>

          {/* map — no CSS filters. The old invert + hue-rotate was there to force
              a light Google embed to match a dark page; on paper it was only
              turning the map's own controls into a black slab. */}
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-line">
              <iframe
                title="Sai Saubhagya on the map"
                className="h-[22rem] w-full sm:h-[30rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${business.mapsEmbedQuery}&z=15&output=embed`}
              />
            </div>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block font-sans text-[11px] uppercase tracking-[0.18em] text-marigold underline-offset-4 hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
