import { useState } from 'react';
import { faq } from '../data/content';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="faq" id="faq">
      <div className="container">
        <h2 className="section-title section-title--center faq__title">FAQ</h2>

        <ol className="faq__list">
          {faq.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;
            return (
              <li key={item.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
                <h3 className="faq__question">
                  <button
                    type="button"
                    className="faq__button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => handleToggle(index)}
                  >
                    <span className="faq__num">{index + 1}.</span>
                    <span className="faq__question-text">{item.q}</span>
                  </button>
                </h3>
                <div className="faq__answer-wrap" id={answerId} role="region">
                  <div className="faq__answer">
                    <p>{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
