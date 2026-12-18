import { asset } from '../lib/asset';
import { devTasks } from '../data/content';

export default function DevTasks() {
  return (
    <section className="dev-tasks" id="services">
      <div className="container">
        <h2 className="section-title dev-tasks__title">
          Наши профессиональные разработчики
          <br className="desktop-br" /> выполняют быстро любые задачи
        </h2>

        <ul className="dev-tasks__grid">
          {devTasks.map((task) => (
            <li key={task.value} className="dev-task">
              <img
                className="dev-task__icon"
                src={asset(`img/${task.icon}`)}
                alt=""
                width="116"
                height="88"
                aria-hidden="true"
              />
              <div className="dev-task__value">{task.value}</div>
              <p className="dev-task__text">{task.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
