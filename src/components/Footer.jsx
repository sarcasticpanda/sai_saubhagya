import { business, waMessages } from '../content';
import { wa } from '../lib/links';

export default function Footer() {
  return (
    /* Deep leaf green, not black — it closes the page firmly without putting a
       slab of black under food photography. */
    <footer className="bg-leaf py-14 text-paper">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            {/* leading-relaxed + py — the ौ matra in सौभाग्य sits high and gets
                sheared off by tight leading */}
            <p className="font-deva text-3xl leading-relaxed text-turmeric">{business.nameHindi}</p>
            <p className="mt-1 font-display text-4xl">{business.fullName}</p>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-paper/70">
              Home-cooked tiffin and pre-booked catering in {business.city}. Cooked by one family, every single day.
            </p>
          </div>

          <ul className="flex flex-col gap-2 text-[14px] text-paper/80">
            <li>
              <a className="hover:text-turmeric" href={wa(waMessages.general)} target="_blank" rel="noreferrer">
                WhatsApp {business.whatsappLabel}
              </a>
            </li>
            <li>
              <a className="hover:text-turmeric" href={`tel:+${business.phoneAlt}`}>
                Call {business.phoneAltLabel}
              </a>
            </li>
            <li>
              <a className="hover:text-turmeric" href={business.mapsUrl} target="_blank" rel="noreferrer">
                Find us on Google Maps
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-paper/20 pt-6">
          <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-paper/50">
            © {new Date().getFullYear()} {business.fullName} · {business.address}
          </p>
          <a href="#top" className="font-sans text-[11px] uppercase tracking-[0.16em] text-paper/60 hover:text-turmeric">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
