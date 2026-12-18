import { asset } from '../lib/asset';
import { supportCards } from '../data/content';

export default function Support() {
  return (
    <section className="support" id="support">
      <div className="container">
        <h2 className="section-title section-title--center support__title">
          Поддержка
          <br />
          от Drupal-coder
        </h2>

        <div className="support__grid">
          {supportCards.map((card) => (
            <article key={card.num} className={`support-card support-card--${card.modifier}`}>
              <span className="support-card__num">{card.num}</span>
              <h3 className="support-card__title">{card.title}</h3>
              <p className="support-card__text">{card.text}</p>
              <img
                className="support-card__art"
                src={asset(`img/${card.icon}`)}
                alt=""
                aria-hidden="true"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
