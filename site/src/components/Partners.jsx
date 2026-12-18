import { partners } from '../data/content';

function PartnerRow({ items, reverse = false }) {
  return (
    <div className={`partners__row${reverse ? ' partners__row--reverse' : ''}`}>
      <div className="partners__track">
        {[0, 1].map((groupIndex) => (
          <div
            className="partners__group"
            key={groupIndex}
            aria-hidden={groupIndex === 1 ? 'true' : undefined}
          >
            {items.map((partner) => (
              <div className="partner" key={`${groupIndex}-${partner.name}`}>
                <span className="partner__mark" aria-hidden="true" />
                <span className="partner__text">
                  <span className="partner__name">{partner.name}</span>
                  <span className="partner__note">{partner.note}</span>
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Partners() {
  const firstRow = partners.slice(0, 5);
  const secondRow = partners.slice(5);

  return (
    <section className="partners" id="partners">
      <div className="container">
        <div className="section-head section-head--center">
          <div>
            <p className="eyebrow eyebrow--center">
              <span className="eyebrow__dot" aria-hidden="true" />
              Партнёры
            </p>
            <h2 className="section-title">С нами варят и подают</h2>
          </div>
          <p className="section-head__lead section-head__lead--center">
            Кофейни, пекарни, офисы и рестораны — от небольших точек у дома до сетевых проектов.
            Для каждого подбираем стабильный профиль обжарки и график поставок.
          </p>
        </div>
      </div>

      <div className="partners__rows" role="region" aria-label="Партнёры ПАР">
        <PartnerRow items={firstRow} />
        <PartnerRow items={secondRow} reverse />
      </div>
    </section>
  );
}
