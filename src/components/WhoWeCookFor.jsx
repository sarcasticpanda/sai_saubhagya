import { tiffin } from '../content';
import FluidImage from './FluidImage';

export default function WhoWeCookFor() {
  return (
    <section className="who-section bg-paper2" aria-labelledby="who-heading">
      <div className="wrap who-layout">
        <div className="who-visual">
          <FluidImage
            src="/images/aloo-paratha-serving.jpg"
            alt="Aloo parathas served with curd and sauce"
            motif="catering"
            className="who-photo"
          />
          <div className="who-visual-copy">
            <p>Something for everyone at the table.</p>
            <a href="#menu">See parathas and thalis <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="who-content">
          <h2 id="who-heading" className="who-editorial-heading">Who we <em>cook for.</em></h2>
          <ol className="who-editorial-list">
            {tiffin.who.map((person, index) => (
              <li key={person.title} className="who-entry">
                <span className="who-entry-number">0{index + 1}</span>
                <div>
                  <h3>{person.title}</h3>
                  <p>{person.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
