import { advantages } from '../data/content';
import { FeatureIcon } from './Icons';

export default function Advantages() {
  return (
    <section className="advantages" id="advantages">
      <div className="container">
        <div className="section-head">
          <div className="section-head__left">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Почему ПАР
            </p>
            <h2 className="section-title">
              Кофе без компромиссов
              <br />
              — от фермы до вашей полки
            </h2>
          </div>
          <p className="section-head__lead">
            Мы небольшая обжарка, поэтому знаем происхождение каждого килограмма зерна и отвечаем
            за вкус в каждой чашке. Вот что стоит за нашей работой.
          </p>
        </div>

        <ul className="advantages__grid">
          {advantages.map((item, index) => (
            <li key={item.icon} className="advantage">
              <div className="advantage__top">
                <span className="advantage__num">{String(index + 1).padStart(2, '0')}</span>
                <span className="advantage__icon">
                  <FeatureIcon name={item.icon} />
                </span>
              </div>
              <h3 className="advantage__title">{item.title}</h3>
              <p className="advantage__text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
