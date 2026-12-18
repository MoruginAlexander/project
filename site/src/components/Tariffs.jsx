import { tariffs } from '../data/content';
import { useOpenContactModal } from '../hooks/useOpenContactModal';

const MOSAIC_COLORS = [
  '#ffffff',
  '#fffdf1',
  '#fef9dc',
  '#fef4d6',
  '#feeed4',
  '#fde6d6',
  '#fcddd5',
  '#fbd2cf',
];

function mosaicColor(row, col) {
  const index = Math.min(
    MOSAIC_COLORS.length - 1,
    Math.max(0, Math.round(col * 0.85 + (row % 5) * 0.35 + (row > 4 ? 0.45 : 0))),
  );
  return MOSAIC_COLORS[index];
}

const MOSAIC_CELLS = Array.from({ length: 8 * 24 }, (_, index) => {
  const row = Math.floor(index / 8);
  const col = index % 8;
  return mosaicColor(row, col);
});

export default function Tariffs() {
  const openContactModal = useOpenContactModal();

  return (
    <section className="tariffs" id="tariffs">
      <div className="tariffs__mosaic" aria-hidden="true">
        {MOSAIC_CELLS.map((color, index) => (
          <span key={index} style={{ backgroundColor: color }} />
        ))}
      </div>

      <div className="container tariffs__container">
        <h2 className="section-title section-title--center tariffs__title">Тарифы</h2>

        <div className="tariffs__cards">
          {tariffs.map((tariff) => (
            <article
              key={tariff.id}
              className={`tariff tariff--${tariff.id}${tariff.featured ? ' tariff--featured' : ''}`}
            >
              <h3 className="tariff__title">{tariff.title}</h3>
              <div className="tariff__divider" aria-hidden="true" />
              <ul className="tariff__list">
                {tariff.features.map((feature) => (
                  <li key={feature} className="tariff__feature">
                    <svg
                      className="tariff__check"
                      width="13"
                      height="11"
                      viewBox="0 0 13 11"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 5.5l3.4 3.6L12 1"
                        stroke="currentColor"
                        strokeWidth="1.4"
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
                className={`tariff__btn tariff__btn--${tariff.button}`}
                onClick={openContactModal}
              >
                Свяжитесь с нами!
              </button>
            </article>
          ))}
        </div>

        <div className="tariffs__note">
          <p>
            Вам не подходят наши тарифы? Оставьте заявку и мы
            <br className="desktop-br" /> предложим вам индивидуальные условия!
          </p>
          <button type="button" className="tariffs__more-link" onClick={openContactModal}>
            Получить индивидуальный тариф
          </button>
        </div>
      </div>
    </section>
  );
}
