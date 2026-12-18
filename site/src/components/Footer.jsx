import { asset } from '../lib/asset';
import { FacebookIcon, TelegramIcon, VkIcon, YoutubeIcon } from './Icons';

const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: <FacebookIcon /> },
  { label: 'ВКонтакте', href: 'https://vk.com/', icon: <VkIcon /> },
  { label: 'Telegram', href: 'https://telegram.org/', icon: <TelegramIcon /> },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: <YoutubeIcon /> },
];

export default function Footer() {
  return (
    <footer className="footer">
      <img
        className="footer__deco"
        src={asset('img/d-big.svg')}
        alt=""
        aria-hidden="true"
        width="462"
        height="277"
      />
      <div className="container footer__inner">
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
        <p className="footer__copy">
          Проект ООО «Инитлаб», Краснодар, Россия.
          <br />
          Drupal является зарегистрированной торговой маркой Dries Buytaert.
        </p>
      </div>
    </footer>
  );
}
