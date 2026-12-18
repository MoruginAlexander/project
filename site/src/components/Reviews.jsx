import { useCallback, useRef, useState } from 'react';
import { asset } from '../lib/asset';
import { reviews } from '../data/content';
import { ChevronLeft, ChevronRight } from './Icons';

const pad = (value) => String(value).padStart(2, '0');

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);
  const total = reviews.length;
  const review = reviews[index];

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <section className="reviews" id="reviews">
      <img
        className="reviews__watermark"
        src={asset('img/d-watermark.svg')}
        alt=""
        aria-hidden="true"
      />
      <div className="container reviews__container">
        <h2 className="section-title section-title--center reviews__title">Отзывы</h2>

        <div
          className="reviews__stage"
          role="region"
          aria-roledescription="карусель"
          aria-label="Отзывы клиентов"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="reviews__sheet reviews__sheet--back" aria-hidden="true" />
          <div className="reviews__sheet reviews__sheet--middle" aria-hidden="true" />

          <article className="reviews__card" aria-live="polite">
            <h3 className="visually-hidden">Отзыв клиента: {review.logoAlt}</h3>
            <div className="reviews__content" key={index}>
              <div className="reviews__logo-wrap">
                <img
                  className="reviews__logo"
                  src={asset(`img/${review.logo}`)}
                  alt={review.logoAlt}
                />
              </div>
              <p className="reviews__text">{review.text}</p>
              <p className="reviews__author">
                {review.author}
                {review.link && (
                  <>
                    {' '}
                    <a
                      className="reviews__link"
                      href={review.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {review.link}
                    </a>
                  </>
                )}
              </p>
            </div>

            <div className="reviews__controls">
              <button
                type="button"
                className="reviews__arrow"
                onClick={goPrev}
                aria-label="Предыдущий отзыв"
              >
                <ChevronLeft />
              </button>
              <div
                className="reviews__counter"
                role="group"
                aria-label={`Отзыв ${index + 1} из ${total}`}
              >
                <span className="reviews__counter-current">{pad(index + 1)}</span>
                <span className="reviews__counter-sep"> / </span>
                <span className="reviews__counter-total">{pad(total)}</span>
              </div>
              <button
                type="button"
                className="reviews__arrow"
                onClick={goNext}
                aria-label="Следующий отзыв"
              >
                <ChevronRight />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
