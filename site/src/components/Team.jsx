import { asset } from '../lib/asset';
import { team } from '../data/content';

export default function Team() {
  return (
    <section className="team" id="team">
      <div className="container">
        <h2 className="section-title section-title--center team__title">Команда</h2>

        <ul className="team__grid">
          {team.map((member) => (
            <li key={member.name} className="member">
              <div className="member__photo-wrap">
                <img
                  className="member__photo"
                  src={asset(`img/${member.photo}`)}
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
          <a className="team__btn" href="#team">
            Вся команда
          </a>
        </div>
      </div>
    </section>
  );
}
