import { asset } from '../lib/asset';
import { clientLogos } from '../data/content';

function LogoRow({ items, reverse = false, modifier = '' }) {
  return (
    <div className={`clients__row${reverse ? ' clients__row--reverse' : ''} ${modifier}`}>
      <div className="clients__track">
        {[0, 1].map((groupIndex) => (
          <div
            className="clients__group"
            key={groupIndex}
            aria-hidden={groupIndex === 1 ? 'true' : undefined}
          >
            {items.map((logo) => (
              <div className="clients__tile" key={`${groupIndex}-${logo.alt}`}>
                <img
                  src={asset(`img/${logo.src}`)}
                  alt={groupIndex === 0 ? logo.alt : ''}
                  width="277"
                  height="149"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Clients() {
  const firstRow = clientLogos.slice(0, 5);
  const secondRow = clientLogos.slice(5);

  return (
    <section className="clients" id="clients">
      <div className="container">
        <h2 className="section-title section-title--center clients__title">С нами работают</h2>
        <p className="clients__subtitle">
          Десятки компаний доверяют нам самое ценное, что у них есть в интернете – свои сайты. Мы
          делаем всё, чтобы наше сотрудничество было долгим.
        </p>
      </div>

      <div className="clients__rows" role="region" aria-label="Клиенты Drupal-coder">
        <LogoRow items={firstRow} />
        <LogoRow items={secondRow} reverse />
      </div>
    </section>
  );
}
