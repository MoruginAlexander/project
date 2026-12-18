import { asset } from '../lib/asset';
import { advantages } from '../data/content';

export default function Advantages() {
  return (
    <section className="advantages" id="advantages">
      <div className="container">
        <div className="advantages__head">
          <h2 className="section-title advantages__title">
            13 лет совершенствуем
            <br />
            компетенции в Друпал
            <br />
            поддержке!
          </h2>
          <p className="advantages__lead">
            Разрабатываем и оптимизируем модули, расширяем
            <br className="desktop-br" /> функциональность сайтов, обновляем дизайн
          </p>
        </div>

        <ul className="advantages__grid">
          {advantages.map((item) => (
            <li key={item.icon} className="advantage">
              <img
                className="advantage__icon"
                src={asset(`img/${item.icon}`)}
                alt=""
                width="116"
                height="88"
                aria-hidden="true"
              />
              <p className="advantage__text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
