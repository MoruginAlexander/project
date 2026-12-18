import { processSteps, qualityBullets } from '../data/content';

function RoastChart() {
  return (
    <div className="roast-chart">
      <div className="roast-chart__head">
        <div>
          <p className="roast-chart__label">Партия № 148 · Эфиопия Гуджи</p>
          <h3 className="roast-chart__title">Кривая обжарки</h3>
        </div>
        <span className="roast-chart__badge">Фильтр · светлая</span>
      </div>

      <svg className="roast-chart__svg" viewBox="0 0 560 250" role="img" aria-label="График изменения температуры зерна во время обжарки">
        <defs>
          <linearGradient id="roastArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E4572E" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#E4572E" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[40, 85, 130, 175, 220].map((y) => (
          <line key={y} x1="38" y1={y} x2="545" y2={y} stroke="rgba(255,248,238,0.12)" strokeDasharray="4 6" />
        ))}
        {[38, 140, 242, 344, 446, 545].map((x) => (
          <line key={x} x1={x} y1="22" x2={x} y2="220" stroke="rgba(255,248,238,0.07)" />
        ))}
        <path
          d="M38 190 C 110 70, 170 66, 250 96 C 330 126, 400 112, 480 78 C 510 66, 532 60, 545 56 L545 220 L38 220 Z"
          fill="url(#roastArea)"
        />
        <path
          d="M38 190 C 110 70, 170 66, 250 96 C 330 126, 400 112, 480 78 C 510 66, 532 60, 545 56"
          fill="none"
          stroke="#F2A65A"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <line x1="248" y1="28" x2="248" y2="220" stroke="#E4572E" strokeWidth="1.5" strokeDasharray="5 5" />
        <line x1="432" y1="28" x2="432" y2="220" stroke="#E7B75B" strokeWidth="1.5" strokeDasharray="5 5" />
        <circle cx="38" cy="190" r="6" fill="#FFF8EE" />
        <circle cx="248" cy="96" r="6" fill="#E4572E" />
        <circle cx="432" cy="88" r="6" fill="#E7B75B" />
        <circle cx="545" cy="56" r="6" fill="#FFF8EE" />
        <text x="44" y="212" fill="#CFC2B4" fontSize="11" fontFamily="Manrope, sans-serif">Загрузка · 200 °C</text>
        <text x="256" y="48" fill="#F2A65A" fontSize="11" fontFamily="Manrope, sans-serif">Поворотная точка</text>
        <text x="440" y="70" fill="#E7B75B" fontSize="11" fontFamily="Manrope, sans-serif">Первый треск</text>
        <text x="454" y="44" fill="#FFF8EE" fontSize="11" fontFamily="Manrope, sans-serif">Сброс · 9:40</text>
        <text x="38" y="16" fill="rgba(255,248,238,0.5)" fontSize="10" fontFamily="Manrope, sans-serif">Температура зерна</text>
      </svg>

      <div className="roast-chart__legend">
        <span>Загрузка 200 °C</span>
        <span>Первый треск 08:15</span>
        <span>Обжарка 9 мин 40 с</span>
        <span>Потеря массы 14,8%</span>
      </div>
    </div>
  );
}

export default function Process() {
  return (
    <section className="process" id="process">
      <div className="container">
        <div className="section-head section-head--dark">
          <div className="section-head__left">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" aria-hidden="true" />
              Как рождается вкус
            </p>
            <h2 className="section-title section-title--light">
              Четыре шага<br />
              до вашей чашки
            </h2>
          </div>
          <p className="section-head__lead">
            Мы не торопим обжарку и не работаем «на склад». Каждая партия проходит один и тот же
            путь: от слепой дегустации образца до пакета с датой и номером.
          </p>
        </div>

        <ol className="process__steps">
          {processSteps.map((step) => (
            <li key={step.num} className="process-step">
              <span className="process-step__num">{step.num}</span>
              <h3 className="process-step__title">{step.title}</h3>
              <p className="process-step__text">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="process__panel">
          <RoastChart />
          <div className="process__quality">
            <h3 className="process__quality-title">Экспертиза, которой можно доверять</h3>
            <ul className="process__quality-list">
              {qualityBullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <p className="process__note">
              Каждую пятницу выкладываем отчёт по обжаренным партиям в Telegram-канале — можно
              посмотреть, когда жарился именно ваш кофе.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
