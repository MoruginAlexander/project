import { useState } from 'react';
import { faq } from '../data/content';
import { useOpenContactModal } from '../hooks/useOpenContactModal';
import { ArrowRightIcon, PlusIcon } from './Icons';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  const openContactModal = useOpenContactModal();

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="faq" id="faq">
      <div className="container faq__layout">
        <aside className="faq__aside">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            Вопросы и ответы
          </p>
          <h2 className="section-title">
            Всё, что важно знать<br />
            до первого заказа
          </h2>
          <p className="faq__lead">
            Собрали самые частые вопросы о свежести, хранении, доставке и подписке. Если вашего
            вопроса здесь нет — напишите нам, ответим в течение рабочего дня.
          </p>
          <button type="button" className="btn btn--primary faq__cta" onClick={openContactModal}>
            Задать свой вопрос
            <ArrowRightIcon />
          </button>
        </aside>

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
                    <span className="faq__num">{String(index + 1).padStart(2, '0')}</span>
                    <span className="faq__question-text">{item.q}</span>
                    <PlusIcon className="faq__icon" />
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
