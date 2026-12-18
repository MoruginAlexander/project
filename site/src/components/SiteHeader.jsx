import { useDispatch, useSelector } from 'react-redux';
import { navItems } from '../data/content';
import { setMobileMenuOpen, toggleMobileMenu } from '../store/uiSlice';
import { BurgerIcon, ChevronDown, Logo } from './Icons';

export default function SiteHeader() {
  const dispatch = useDispatch();
  const mobileMenuOpen = useSelector((state) => state.ui.mobileMenuOpen);

  const closeMenu = () => {
    if (mobileMenuOpen) dispatch(setMobileMenuOpen(false));
  };

  return (
    <header className="site-header" id="site-header">
      <div className="container site-header__inner">
        <Logo onClick={closeMenu} />

        <nav className="nav" aria-label="Основная навигация">
          <ul className="nav__list">
            {navItems.map((item, index) => {
              const hasChildren = Boolean(item.children?.length);
              return (
                <li
                  key={item.id}
                  className={`nav__item${hasChildren ? ' nav__item--has-children' : ''}${
                    index === 0 ? ' nav__item--active' : ''
                  }`}
                >
                  <a className="nav__link" href={item.href}>
                    <span>{item.label}</span>
                    {hasChildren && <ChevronDown className="nav__chevron" />}
                  </a>
                  {hasChildren && (
                    <div className="dropdown">
                      <ul className="dropdown__box">
                        {item.children.map((child) => (
                          <li key={child.label} className="dropdown__item">
                            <a className="dropdown__link" href={child.href}>
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <a className="site-header__cta" href="#contacts">
          Подобрать кофе
        </a>

        <button
          type="button"
          className={`burger${mobileMenuOpen ? ' burger--open' : ''}`}
          aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => dispatch(toggleMobileMenu())}
        >
          <BurgerIcon />
        </button>
      </div>
    </header>
  );
}
