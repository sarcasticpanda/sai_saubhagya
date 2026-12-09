import { batches, waMessages } from '../content';
import { wa } from '../lib/links';

export default function Batches() {
  return (
    <section className="batch-compact" aria-labelledby="batch-heading">
      <div className="wrap batch-compact-layout">
        <div className="batch-compact-intro">
          <p className="eyebrow">Fresh for each round</p>
          <h2 id="batch-heading">Lunch, then <em>dinner.</em></h2>
          <p>We cook again for the evening round.</p>
        </div>
        <div className="batch-compact-rounds">
          {batches.map((batch) => (
            <div className="batch-compact-round" key={batch.id}>
              <span>{batch.kicker}</span>
              <strong>{batch.id === 'day' ? '12:30 pm' : '7:30 pm'}</strong>
              <p>{batch.id === 'day' ? 'Lunch leaves the kitchen hot.' : 'Fresh atta and sabzi for dinner.'}</p>
            </div>
          ))}
          <a href={wa(waMessages.tiffin)} target="_blank" rel="noreferrer">Ask about a daily tiffin <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}
