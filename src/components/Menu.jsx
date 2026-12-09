import { useState, useRef } from 'react';
import { gsap, useGSAP, REDUCED } from '../lib/gsapSetup';
import { business, catering, makeYourOwnExample, menuCategories, waMessages } from '../content';
import { wa } from '../lib/links';
import FluidImage from './FluidImage';

const foodPhotoAlt = (item) => `Serving example for ${item.name}`;

const parathaMenu = catering.menus.find((menu) => menu.id === 'paratha');

function ParathaCounter() {
  if (!parathaMenu) return null;
  return (
    <div className="paratha-feature" aria-labelledby="paratha-counter-heading">
      <div className="paratha-feature-copy">
        <p className="paratha-feature-context">{parathaMenu.for}</p>
        <h4 id="paratha-counter-heading">Paratha <em>counter</em></h4>
        <p className="paratha-feature-intro">Fresh from the tawa for a family brunch or a small gathering. Choose the fillings and sides that suit your guests.</p>
        <ul className="paratha-feature-dishes">
          {parathaMenu.dishes.map((dish) => <li key={dish}>{dish}</li>)}
        </ul>
        <a className="paratha-feature-cta" href={wa(waMessages.cateringMenu(parathaMenu.name))} target="_blank" rel="noreferrer">
          Plan a paratha counter <span aria-hidden="true">↗</span>
        </a>
        <p className="paratha-feature-note">Quoted for your guest count and chosen menu.</p>
      </div>
      <div className="paratha-feature-stage" aria-label="Paratha serving examples">
        {parathaMenu.imageStrip.map(({ src, alt }, index) => (
          <figure className={`paratha-feature-photo paratha-feature-photo--${index + 1}`} key={src}>
            <img src={src} alt={alt} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
    </div>
  );
}

function priceLabel(price) {
  return price == null ? 'Ask for price' : `₹${price}`;
}

function Dish({ item, featured = false }) {
  return (
    <article className={`menu-dish group ${featured ? 'menu-dish--featured' : ''} ${featured && item.name === 'Sattu Paratha Combo' ? 'menu-dish--sattu' : ''} ${item.photo ? 'menu-dish--with-photo' : ''}`}>
      {item.photo ? (
        <FluidImage src={item.photo} alt={foodPhotoAlt(item)} motif="catering" className="menu-dish-photo" />
      ) : null}
      <div className="menu-dish-copy">
        <div className="menu-dish-heading">
          <h4>{item.name}</h4>
          <span className={`menu-dish-price ${item.price == null ? 'menu-dish-price--ask' : ''}`}>{priceLabel(item.price)}</span>
        </div>
        <p>{item.desc}</p>
        {item.badge && <span className="menu-dish-note">{item.badge}</span>}
        <a href={wa(waMessages.itemOrder(item.name, item.price))} target="_blank" rel="noreferrer" className="menu-dish-order">
          {item.price == null ? 'Ask about this dish' : 'Order this dish'} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const root = useRef(null);

  useGSAP(() => {
    if (REDUCED) return;
    gsap.from('.menu-head', {
      y: 30, opacity: 0, duration: 1, ease: 'lid',
      scrollTrigger: { trigger: root.current, start: 'top 80%' },
    });
  }, { scope: root });

  const query = searchQuery.trim().toLowerCase();
  const filteredCategories = menuCategories
    .map((cat) => {
      if (activeCategory !== 'all' && cat.id !== activeCategory) return null;
      const items = cat.items.filter((item) =>
        item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query)
      );
      return items.length ? { ...cat, items } : null;
    })
    .filter(Boolean);

  const totalItemsCount = menuCategories.reduce((sum, cat) => sum + cat.items.length, 0);

  return (
    <section id="menu" ref={root} className="section menu-section border-t border-line bg-paper2/70">
      <div className="wrap">
        <div className="menu-head">
          <h2 className="display text-ink">
            A plate to<br /> look forward to.
          </h2>
          <p className="text-ink2">
            The everyday tiffin, a plate of poha, or a meal for everyone at home. Choose a dish and order directly on WhatsApp.
          </p>
        </div>

        <div className="menu-browse-head">
          <div>
            <h3>Explore the full menu</h3>
            <p>Browse by dish or search for something specific.</p>
          </div>
          <label className="menu-search">
            <span>Find a dish</span>
            <span className="menu-search-input-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" />
              </svg>
              <input
                type="search"
                placeholder="Thali, paratha, paneer…"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </span>
          </label>
        </div>

        <div className="menu-tabs-wrap border-y border-ink/20" aria-label="Menu categories">
          <div className="menu-tabs">
            <button className="menu-tab" aria-pressed={activeCategory === 'all'} onClick={() => setActiveCategory('all')}>
              All dishes <span>{totalItemsCount}</span>
            </button>
            {menuCategories.map((cat) => (
              <button key={cat.id} className="menu-tab" aria-pressed={activeCategory === cat.id} onClick={() => setActiveCategory(cat.id)}>
                {cat.name} <span>{cat.items.length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="menu-categories">
          {filteredCategories.length === 0 ? (
            <div className="menu-empty">
              <h3>No dish found for “{searchQuery}”</h3>
              <p>Try another ingredient or see the complete menu.</p>
              <button onClick={() => { setSearchQuery(''); setActiveCategory('all'); }} className="menu-empty-reset">Show all dishes</button>
            </div>
          ) : filteredCategories.map((cat) => {
            const showFeature = (cat.id === 'thali' || cat.id === 'paratha') && !query;
            const featuredItem = cat.id === 'paratha'
              ? cat.items.find((item) => item.name === 'Sattu Paratha Combo')
              : cat.items[0];
            return (
              <section key={cat.id} className="menu-category" id={`menu-cat-${cat.id}`}>
                <div className="menu-category-head">
                  <div>
                    <h3>{cat.name}</h3>
                    {cat.subtext && <p>{cat.subtext}</p>}
                  </div>
                  <span>{cat.items.length} {cat.items.length === 1 ? 'dish' : 'dishes'}</span>
                </div>
                {cat.id === 'paratha' && !query && <ParathaCounter />}
                {showFeature && featuredItem && <Dish item={featuredItem} featured />}
                <div className="menu-dish-grid">
                  {(showFeature ? cat.items.filter((item) => item !== featuredItem) : cat.items).map((item) => <Dish key={item.name} item={item} />)}
                </div>
              </section>
            );
          })}
        </div>

        <div className="menu-catering-note" id="make-your-own">
          <div className="menu-custom-intro">
            <h3>Make your own meal</h3>
            <p>Start with a plate you like, then tell us what you would change. We can plan meals for one person, a family, or a gathering.</p>
            <a className="menu-custom-more" href="#catering">See catering options <span aria-hidden="true">↗</span></a>
          </div>
          <div className="menu-custom-example">
            <div className="menu-custom-example-head">
              <h4>{makeYourOwnExample.name}</h4>
              <span>₹{makeYourOwnExample.price}</span>
            </div>
            <p>{makeYourOwnExample.desc}</p>
            <p className="menu-custom-beyond">Many more combinations are possible. Tell us the dishes, portions and number of people; we’ll confirm the menu and price.</p>
            <div className="menu-custom-actions">
              <a className="btn btn-fill" href={wa(waMessages.itemOrder(makeYourOwnExample.name, makeYourOwnExample.price))} target="_blank" rel="noreferrer">Ask for this thali</a>
              <a className="btn btn-ghost" href={wa(waMessages.customMenu)} target="_blank" rel="noreferrer">Message your plan</a>
              <a className="menu-custom-call" href={`tel:+${business.whatsapp}`}>Call us <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <ul className="menu-custom-numbers" aria-label="About our kitchen">
            <li><strong>250</strong><span>plates at our largest gathering</span></li>
            <li><strong>2</strong><span>fresh cooking batches each day</span></li>
          </ul>
        </div>
        <p className="menu-photo-note">Sai Saubhagya photos appear alongside serving examples. Actual dishes and portions may vary.</p>
      </div>
    </section>
  );
}
