import { asset } from '../lib/asset';
import { team } from '../data/content';
import { ArrowRightIcon } from './Icons';

export default function Team() {
  return (
    <section className="team" id="team">
      <div className="container">
        <div className="section-head section-head--center">
          <div>
            <p className="eyebrow eyebrow--center">
              <span className="eyebrow__dot" aria-hidden="true" />
              Команда
            </p>
            <h2 className="section-title">Люди, которые жарят ваш кофе</h2>
          </div>
          <p className="section-head__lead section-head__lead--center">
            Нас пятеро, и каждый отвечает за свой этап: закупку зерна, обжарку, качество, обучение и
            заботу о гостях.
          </p>
        </div>

        <ul className="team__grid">
          {team.map((member) => (
            <li key={member.name} className="member">
              <div className="member__photo-wrap">
                <img
                  className="member__photo"
                  src={asset(`media/${member.photo}`)}
                  alt={`${member.name} — ${member.role}`}
                  width="300"
                  height="300"
                />
              </div>
              <h3 className="member__name">{member.name}</h3>
              <p className="member__role">{member.role}</p>
            </li>
          ))}
        </ul>

        <div className="team__actions">
          <a className="btn btn--outline" href="#contacts">
            Прийти в гости
            <ArrowRightIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
