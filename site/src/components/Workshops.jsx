import { workshops } from '../data/content';
import { useOpenContactModal } from '../hooks/useOpenContactModal';
import { ArrowRightIcon, ClockIcon, FeatureIcon } from './Icons';

export default function Workshops() {
  const openContactModal = useOpenContactModal();

  return (
    <section className="workshops" id="workshops">
      <div className="container">
        <div className="section-head">
          <div className="section-head__left">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Школа ПАР
            </p>
            <h2 className="section-title">
              Научим варить кофе,<br />
              который хочется повторять
            </h2>
          </div>
          <p className="section-head__lead">
            Небольшие группы до шести человек в обжарочном цехе. Всё оборудование, зерно и
            материалы включены — уходите с навыком и пакетом свежего кофе.
          </p>
        </div>

        <ul className="workshops__grid">
          {workshops.map((item) => (
            <li key={item.title} className="workshop">
              <div className="workshop__top">
                <span className="workshop__icon">
                  <FeatureIcon name={item.icon} />
                </span>
                <span className="workshop__duration">
                  <ClockIcon />
                  {item.duration}
                </span>
              </div>
              <h3 className="workshop__title">{item.title}</h3>
              <p className="workshop__text">{item.text}</p>
              <div className="workshop__bottom">
                <span className="workshop__price">{item.price}</span>
                <button type="button" className="workshop__btn" onClick={openContactModal}>
                  Записаться
                  <ArrowRightIcon />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
