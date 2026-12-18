import { useEffect, useRef } from 'react';
import { asset } from '../lib/asset';
import { stats } from '../data/content';
import SiteHeader from './SiteHeader';

export default function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    // В некоторых браузерах autoplay может не сработать до явного play().
    const tryPlay = () => {
      const promise = video.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => {
          /* Если автозапуск запрещён — останется тёмный фон */
        });
      }
    };
    tryPlay();
    video.addEventListener('canplay', tryPlay);
    return () => video.removeEventListener('canplay', tryPlay);
  }, []);

  return (
    <section className="hero" id="top">
      <video
        ref={videoRef}
        className="hero__video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex="-1"
      >
        <source src={asset('video/video.mp4')} type="video/mp4" />
      </video>
      <div className="hero__overlay" aria-hidden="true" />

      <SiteHeader />

      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 className="hero__title">
            Поддержка
            <br />
            сайтов на Drupal
          </h1>
          <p className="hero__subtitle">
            Сопровождение и поддержка сайтов
            <br className="hero__br" /> на CMS Drupal любых версий и запущенности
          </p>
          <a className="hero__btn" href="#tariffs">
            Тарифы
          </a>
        </div>

        <ul className="hero__stats" aria-label="Drupal-coder в цифрах">
          {stats.map((stat) => (
            <li key={stat.value} className={`stat${stat.hasCup ? ' stat--first' : ''}`}>
              <div className="stat__value">
                <span>{stat.value}</span>
                {stat.hasCup && (
                  <img
                    className="stat__cup"
                    src={asset('img/cup.png')}
                    alt=""
                    width="59"
                    height="58"
                    aria-hidden="true"
                  />
                )}
              </div>
              <p className="stat__label">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
