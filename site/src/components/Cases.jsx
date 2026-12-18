import { asset } from '../lib/asset';
import { cases } from '../data/content';

const isOverlay = (type) => type === 'overlay-wide' || type === 'overlay-tall';

function CaseCard({ item, index }) {
  const desktopWidth = item.type === 'overlay-wide' ? 740 : 360;
  const desktopHeight = item.type === 'text-top' ? 183 : item.type === 'text-bottom' ? 198 : 475;
  const overlay = isOverlay(item.type);

  if (overlay) {
    return (
      <article className={`case case--${index + 1} case--${item.type}`}>
        <picture className="case__picture">
          <source media="(max-width: 767px)" srcSet={asset(`img/cases/mobile-case-${index + 1}.jpg`)} />
          <img
            className="case__image case__image--overlay"
            src={asset(`img/${item.image}`)}
            alt=""
            width={desktopWidth}
            height={desktopHeight}
          />
        </picture>
        <h3 className="visually-hidden">{item.title}</h3>
      </article>
    );
  }

  return (
    <article className={`case case--${index + 1} case--${item.type}`}>
      <picture className="case__picture">
        <source media="(max-width: 767px)" srcSet={asset(`img/cases/mobile-case-${index + 1}.jpg`)} />
        <img
          className="case__image"
          src={asset(`img/${item.image}`)}
          alt={item.imageAlt}
          width={desktopWidth}
          height={desktopHeight}
        />
      </picture>
      <div className="case__body">
        <h3 className="case__title">{item.title}</h3>
        <time className="case__date" dateTime={item.dateTime}>
          {item.date}
        </time>
        <p className="case__text">{item.text}</p>
      </div>
    </article>
  );
}

export default function Cases() {
  return (
    <section className="cases" id="cases">
      <div className="container">
        <h2 className="section-title section-title--center cases__title">Последние кейсы</h2>
        <div className="cases__grid">
          {cases.map((item, index) => (
            <CaseCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
