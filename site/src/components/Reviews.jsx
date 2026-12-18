import { useCallback, useRef, useState } from 'react';
import { reviews } from '../data/content';
import { ChevronLeft, ChevronRight, StarIcon } from './Icons';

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

  return (
    <section className="reviews" id="reviews">
      <div className="container">
        <div className="reviews__head">
          <p className="eyebrow eyebrow--light eyebrow--center">
            <span className="eyebrow__dot" aria-hidden="true" />
            Отзывы гостей
          </p>
          <h2 className="section-title section-title--light">Что говорят о ПАР</h2>
        </div>

        <div
          className="reviews__stage"
          role="region"
          aria-roledescription="карусель"
          aria-label="Отзывы гостей"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={(event) => {
            touchStartX.current = event.changedTouches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const delta = event.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(delta) > 45) {
              if (delta < 0) goNext();
              else goPrev();
            }
            touchStartX.current = null;
          }}
        >
          <button
            type="button"
            className="reviews__arrow reviews__arrow--prev"
            onClick={goPrev}
            aria-label="Предыдущий отзыв"
          >
            <ChevronLeft />
          </button>

          <article className="reviews__card" aria-live="polite">
            <span className="reviews__quote" aria-hidden="true">
              “
            </span>
            <h3 className="visually-hidden">Отзыв гостя: {review.name}</h3>
            <div className="reviews__content" key={index}>
              <div className="reviews__stars" role="img" aria-label={`Оценка ${review.rating} из 5`}>
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <StarIcon key={starIndex} filled={starIndex < review.rating} />
                ))}
              </div>
              <blockquote className="reviews__text">{review.text}</blockquote>
              <footer className="reviews__author">
                <span className="reviews__avatar" aria-hidden="true">
                  {review.initials}
                </span>
                <span className="reviews__author-info">
                  <strong>{review.name}</strong>
                  <span>{review.meta}</span>
                </span>
              </footer>
            </div>
          </article>

          <button
            type="button"
            className="reviews__arrow reviews__arrow--next"
            onClick={goNext}
            aria-label="Следующий отзыв"
          >
            <ChevronRight />
          </button>
        </div>

        <div className="reviews__footer">
          <div className="reviews__dots" role="group" aria-label="Выбор отзыва">
            {reviews.map((item, dotIndex) => (
              <button
                key={item.name}
                type="button"
                aria-label={`Отзыв ${dotIndex + 1}: ${item.name}`}
                aria-current={dotIndex === index ? 'true' : undefined}
                className={`reviews__dot${dotIndex === index ? ' is-active' : ''}`}
                onClick={() => setIndex(dotIndex)}
              />
            ))}
          </div>
          <div
            className="reviews__counter"
            role="group"
            aria-label={`Отзыв ${index + 1} из ${total}`}
          >
            <span className="reviews__counter-current">{pad(index + 1)}</span>
            <span className="reviews__counter-sep"> / </span>
            <span className="reviews__counter-total">{pad(total)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
