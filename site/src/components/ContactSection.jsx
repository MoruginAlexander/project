import { brand, contacts } from '../data/content';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from './Icons';
import ContactForm from './ContactForm';

export default function ContactSection() {
  return (
    <section className="contact" id="contacts">
      <div className="contact__deco" aria-hidden="true">
        <svg viewBox="0 0 520 520" fill="none">
          <circle cx="260" cy="260" r="250" stroke="rgba(255,248,238,0.12)" strokeWidth="1.5" />
          <circle cx="260" cy="260" r="190" stroke="rgba(255,248,238,0.09)" strokeWidth="1.5" strokeDasharray="6 10" />
          <path
            d="M176 286h128v50c0 46-28 78-64 78s-64-32-64-78v-50Z"
            stroke="#F2A65A"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path d="M304 300h24c24 0 40 16 40 38s-16 36-40 36h-22" stroke="#F2A65A" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M204 240c-18-26 18-42 0-72M250 230c-20-28 20-46 0-80M296 240c-18-26 18-42 0-72"
            stroke="#E4572E"
            strokeWidth="5"
            strokeLinecap="round"
            opacity=".85"
          />
          <ellipse cx="148" cy="404" rx="22" ry="15" transform="rotate(-28 148 404)" fill="#E7B75B" opacity=".8" />
          <ellipse cx="372" cy="414" rx="22" ry="15" transform="rotate(24 372 414)" fill="#E7B75B" opacity=".8" />
        </svg>
      </div>

      <div className="container contact__inner">
        <div className="contact__info">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow__dot" aria-hidden="true" />
            На связи
          </p>
          <h2 className="contact__title">
            Подберём кофе<br />
            под ваш вкус
          </h2>
          <p className="contact__desc">
            Расскажите, что любите пить по утрам, какая у вас кофемашина или способ заваривания — мы
            предложим зерно, помол и рецепт. Для кофеен и офисов подготовим расчёт поставок.
          </p>

          <ul className="contact__details">
            <li>
              <a className="contact__link" href={contacts.phoneHref}>
                <span className="contact__icon">
                  <PhoneIcon />
                </span>
                <span>
                  <strong>{contacts.phone}</strong>
                  <small>Ежедневно с 9:00 до 21:00</small>
                </span>
              </a>
            </li>
            <li>
              <a className="contact__link" href={contacts.emailHref}>
                <span className="contact__icon">
                  <MailIcon />
                </span>
                <span>
                  <strong>{contacts.email}</strong>
                  <small>Отвечаем в течение рабочего дня</small>
                </span>
              </a>
            </li>
            <li>
              <span className="contact__link contact__link--static">
                <span className="contact__icon">
                  <PinIcon />
                </span>
                <span>
                  <strong>{brand.address}</strong>
                  <small>Обжарочный цех и кофейня-бар</small>
                </span>
              </span>
            </li>
            <li>
              <span className="contact__link contact__link--static">
                <span className="contact__icon">
                  <ClockIcon />
                </span>
                <span>
                  <strong>{brand.hours}</strong>
                  <small>Каппинг по субботам в 12:00</small>
                </span>
              </span>
            </li>
          </ul>
        </div>

        <div className="contact__form-card">
          <div className="contact__form-head">
            <h3>Оставить заявку</h3>
            <p>Поможем выбрать кофе, оформим подписку или запишем на мастер-класс.</p>
          </div>
          <ContactForm formId="page" idPrefix="page" />
        </div>
      </div>
    </section>
  );
}
