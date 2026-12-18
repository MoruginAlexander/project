import { Link } from 'react-router-dom';
import { brand, contacts } from '../data/content';
import {
  FacebookIcon,
  Logo,
  TelegramIcon,
  VkIcon,
  YoutubeIcon,
} from './Icons';

const socials = [
  { label: 'Telegram', href: 'https://telegram.org/', icon: <TelegramIcon /> },
  { label: 'ВКонтакте', href: 'https://vk.com/', icon: <VkIcon /> },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: <FacebookIcon /> },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: <YoutubeIcon /> },
];

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__watermark" aria-hidden="true">
        ПАР
      </span>
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo />
          <p className="footer__tagline">
            Обжариваем кофе малыми партиями в Москве и отправляем по России в первые сутки после
            обжарки.
          </p>
          <ul className="footer__socials" aria-label="Мы в социальных сетях">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  className="footer__social"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__title">Меню</h3>
          <ul className="footer__list">
            <li>
              <a href="#collection">Кофе</a>
            </li>
            <li>
              <a href="#pricing">Подписка</a>
            </li>
            <li>
              <a href="#workshops">Обучение</a>
            </li>
            <li>
              <a href="#process">Обжарка</a>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__title">Компания</h3>
          <ul className="footer__list">
            <li>
              <a href="#team">Команда</a>
            </li>
            <li>
              <a href="#faq">Вопросы</a>
            </li>
            <li>
              <a href="#contacts">Контакты</a>
            </li>
            <li>
              <Link to="/privacy">Политика конфиденциальности</Link>
            </li>
          </ul>
        </div>

        <div className="footer__col footer__col--contacts">
          <h3 className="footer__title">Контакты</h3>
          <ul className="footer__list">
            <li>
              <a href={contacts.phoneHref}>{contacts.phone}</a>
            </li>
            <li>
              <a href={contacts.emailHref}>{contacts.email}</a>
            </li>
            <li>{brand.address}</li>
            <li>{brand.hours}</li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} ПАР — кофейная обжарка. Все права защищены.</p>
        <p>Сделано с любовью к свежей обжарке.</p>
      </div>
    </footer>
  );
}
