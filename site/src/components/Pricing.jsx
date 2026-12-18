import { pricing } from '../data/content';
import { useOpenContactModal } from '../hooks/useOpenContactModal';
import { ArrowRightIcon } from './Icons';

export default function Pricing() {
  const openContactModal = useOpenContactModal();

  return (
    <section className="pricing" id="pricing">
      <div className="pricing__blob pricing__blob--one" aria-hidden="true" />
      <div className="pricing__blob pricing__blob--two" aria-hidden="true" />

      <div className="container">
        <div className="section-head section-head--center">
          <div>
            <p className="eyebrow eyebrow--center">
              <span className="eyebrow__dot" aria-hidden="true" />
              Подписка и наборы
            </p>
            <h2 className="section-title">Выберите свой кофейный ритм</h2>
          </div>
          <p className="section-head__lead section-head__lead--center">
            Можно начать с одного набора или получать свежую обжарку каждые две недели. Подписку
            легко поставить на паузу и изменить под свой график.
          </p>
        </div>

        <div className="pricing__cards">
          {pricing.map((plan) => (
            <article
              key={plan.id}
              className={`plan plan--${plan.id}${plan.featured ? ' plan--featured' : ''}`}
            >
              {plan.featured && <span className="plan__badge">Выбор гостей</span>}
              <h3 className="plan__title">{plan.title}</h3>
              <div className="plan__price-row">
                <span className="plan__price">{plan.price}</span>
                <span className="plan__period">{plan.period}</span>
              </div>
              <ul className="plan__features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="8" cy="8" r="8" fill="currentColor" opacity="0.16" />
                      <path
                        d="M4.6 8.2l2.2 2.2 4.6-4.8"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={`plan__btn plan__btn--${plan.button}`}
                onClick={openContactModal}
              >
                {plan.buttonText}
                <ArrowRightIcon />
              </button>
            </article>
          ))}
        </div>

        <div className="pricing__note">
          <p>
            Не знаете, с чего начать? Расскажите о любимых вкусах — соберём первую корзину и
            подберём помол под ваш способ заваривания.
          </p>
          <button type="button" className="link-btn" onClick={openContactModal}>
            Подобрать кофе
            <ArrowRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
