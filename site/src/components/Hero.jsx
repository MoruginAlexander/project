import { useEffect, useRef } from 'react';
import { asset } from '../lib/asset';
import { stats } from '../data/content';
import SiteHeader from './SiteHeader';
import { ArrowRightIcon } from './Icons';

export default function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const tryPlay = () => {
      const promise = video.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => {
          /* Если автозапуск запрещён — останется постер и тёмный фон */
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
        poster={asset('media/hero-poster.jpg')}
        aria-hidden="true"
        tabIndex="-1"
      >
        <source src={asset('media/video/coffee-bg.mp4')} type="video/mp4" />
      </video>
      <div className="hero__overlay" aria-hidden="true" />

      <SiteHeader />

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            Кофейная обжарка · Москва
          </p>
          <h1 className="hero__title">
            Кофе, который
            <br />
            помнит дату обжарки
          </h1>
          <p className="hero__subtitle">
            Обжариваем микролотами в Москве и отправляем по России в первые сутки. Помогаем выбрать
            вкус, помол и рецепт — даже если вы варите кофе первый раз.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#collection">
              Выбрать кофе
              <ArrowRightIcon />
            </a>
            <a className="btn btn--ghost" href="#process">
              Как мы обжариваем
            </a>
          </div>
        </div>

        <ul className="hero__stats" aria-label="ПАР в цифрах">
          {stats.map((stat) => (
            <li key={stat.value} className="hero-stat">
              <span className="hero-stat__value">{stat.value}</span>
              <span className="hero-stat__label">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
