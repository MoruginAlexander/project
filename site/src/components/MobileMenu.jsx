import { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import $ from 'jquery';
import { brand, navItems } from '../data/content';
import { setMobileMenuOpen } from '../store/uiSlice';
import { ChevronDown } from './Icons';

export default function MobileMenu() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.ui.mobileMenuOpen);
  const panelRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [openSub, setOpenSub] = useState(null);

  const items = useMemo(
    () =>
      navItems.map((item, index) => ({
        ...item,
        number: String(index + 1).padStart(2, '0'),
      })),
    [],
  );

  // Открытие/закрытие панели и подменю анимируются через jQuery.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;
    const $panel = $(panel);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduceMotion ? 0 : 340;

    const getPanelHeight = () => {
      const header = document.getElementById('site-header');
      const headerHeight = header ? header.getBoundingClientRect().height : 64;
      return Math.max(260, window.innerHeight - headerHeight);
    };

    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      document.body.classList.add('menu-open');
      setOpenSub('coffee');
      $panel.stop(true, true).show();
      if (reduceMotion) {
        $panel.css({ height: getPanelHeight() });
      } else {
        $panel.css({ height: 0 }).animate({ height: getPanelHeight() }, duration);
      }

      const focusTimer = window.setTimeout(() => {
        const firstLink = panel.querySelector('a, button');
        if (firstLink) firstLink.focus({ preventScroll: true });
      }, 60);

      const handleKey = (event) => {
        if (event.key === 'Escape') dispatch(setMobileMenuOpen(false));
      };
      const handleResize = () => {
        if (window.innerWidth >= 992) dispatch(setMobileMenuOpen(false));
        else if ($panel.is(':visible')) $panel.css({ height: getPanelHeight() });
      };
      document.addEventListener('keydown', handleKey);
      window.addEventListener('resize', handleResize);
      return () => {
        window.clearTimeout(focusTimer);
        document.removeEventListener('keydown', handleKey);
        window.removeEventListener('resize', handleResize);
      };
    }

    document.body.classList.remove('menu-open');
    setOpenSub(null);
    if ($panel.is(':visible')) {
      if (reduceMotion) {
        $panel.stop(true, true).hide();
      } else {
        $panel.stop(true, true).animate({ height: 0 }, duration, () => $panel.hide());
      }
    }
    if (previousFocusRef.current) {
      const burger = document.querySelector('.burger');
      if (burger) burger.focus({ preventScroll: true });
      previousFocusRef.current = null;
    }
    return undefined;
  }, [isOpen, dispatch]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduceMotion ? 0 : 260;
    panel.querySelectorAll('.mobile-menu__sub').forEach((sub) => {
      const $sub = $(sub);
      const shouldOpen = isOpen && sub.dataset.sub === openSub;
      if (shouldOpen && !$sub.is(':visible')) {
        $sub.stop(true, true).hide().slideDown(duration);
      } else if (!shouldOpen && $sub.is(':visible')) {
        $sub.stop(true, true).slideUp(duration);
      }
    });
  }, [openSub, isOpen]);

  useEffect(() => {
    if (isOpen) setOpenSub((prev) => prev || 'coffee');
  }, [isOpen]);

  useEffect(
    () => () => {
      document.body.classList.remove('menu-open');
    },
    [],
  );

  const handleToggleSub = (id) => {
    setOpenSub((prev) => (prev === id ? null : id));
  };

  return (
    <nav
      id="mobile-menu"
      className="mobile-menu"
      ref={panelRef}
      style={{ display: 'none' }}
      aria-label="Мобильная навигация"
      aria-hidden={!isOpen}
    >
      <div className="mobile-menu__inner">
        <ul className="mobile-menu__list">
          {items.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const expanded = openSub === item.id && hasChildren;
            return (
              <li key={item.id} className="mobile-menu__item">
                {hasChildren ? (
                  <button
                    type="button"
                    className={`mobile-menu__link mobile-menu__toggle${expanded ? ' is-expanded' : ''}`}
                    aria-expanded={expanded}
                    onClick={() => handleToggleSub(item.id)}
                  >
                    <span className="mobile-menu__num">{item.number}</span>
                    <span className="mobile-menu__label">{item.label}</span>
                    <ChevronDown className="mobile-menu__chevron" />
                  </button>
                ) : (
                  <a
                    className="mobile-menu__link"
                    href={item.href}
                    onClick={() => dispatch(setMobileMenuOpen(false))}
                  >
                    <span className="mobile-menu__num">{item.number}</span>
                    <span className="mobile-menu__label">{item.label}</span>
                  </a>
                )}
                {hasChildren && (
                  <ul className="mobile-menu__sub" data-sub={item.id}>
                    {item.children.map((child) => (
                      <li key={child.label} className="mobile-menu__sub-item">
                        <a
                          className="mobile-menu__sub-link"
                          href={child.href}
                          onClick={() => dispatch(setMobileMenuOpen(false))}
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mobile-menu__footer">
          <p className="mobile-menu__footer-title">Обжарочный цех и кофейня</p>
          <p>{brand.address}</p>
          <p>{brand.hours}</p>
          <a className="mobile-menu__phone" href={brand.phoneHref}>
            {brand.phone}
          </a>
        </div>
      </div>
    </nav>
  );
}
