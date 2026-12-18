import { asset } from '../lib/asset';
import { contacts } from '../data/content';
import { MailIcon, PhoneIcon } from './Icons';
import ContactForm from './ContactForm';

export default function ContactSection() {
  return (
    <section className="contact" id="contacts">
      <img
        className="contact__deco"
        src={asset('img/d-flying.svg')}
        alt=""
        aria-hidden="true"
        width="246"
        height="147"
      />

      <div className="container contact__inner">
        <div className="contact__info">
          <h2 className="contact__title">
            Оставить заявку на
            <br />
            поддержку сайта
          </h2>
          <p className="contact__desc">
            Срочно нужна поддержка сайта? Ваша команда не успевает справиться самостоятельно или
            предыдущий подрядчик не справился с работой? Тогда вам точно к нам! Просто оставьте
            заявку и наш менеджер с вами свяжется!
          </p>

          <div className="contact__details">
            <a className="contact__phone" href={contacts.phoneHref}>
              <PhoneIcon className="contact__icon" />
              <span>{contacts.phone}</span>
            </a>
            <a className="contact__email" href={contacts.emailHref}>
              <MailIcon className="contact__icon" />
              <span>{contacts.email}</span>
            </a>
          </div>
        </div>

        <div className="contact__form">
          <ContactForm formId="page" idPrefix="page" />
        </div>
      </div>
    </section>
  );
}
