import { asset } from '../lib/asset';
import { expertiseBullets } from '../data/content';

export default function Expertise() {
  return (
    <section className="expertise" id="expertise">
      <div className="expertise__panel" aria-hidden="true" />
      <div className="container expertise__inner">
        <div className="expertise__content">
          <h2 className="section-title expertise__title">
            Экспертиза в Drupal,
            <br />
            опыт 14 лет!
          </h2>
          <ul className="expertise__list">
            {expertiseBullets.map((bullet) => (
              <li key={bullet.text} className="expertise__item">
                {bullet.linkText ? (
                  <>
                    Участвуем в разработке ядра Drupal и модулей на Drupal.org, разрабатываем{' '}
                    <a
                      className="expertise__link"
                      href={bullet.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {bullet.linkText}
                    </a>
                  </>
                ) : (
                  bullet.text
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <img
        className="expertise__laptop"
        src={asset('img/laptop.png')}
        alt="Интерфейс личного кабинета Helpdesk Drupal-coder на экране ноутбука"
        width="1134"
        height="1094"
      />
    </section>
  );
}
