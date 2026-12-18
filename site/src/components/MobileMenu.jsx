import { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import $ from 'jquery';
import { navItems } from '../data/content';
import { setMobileMenuOpen } from '../store/uiSlice';
import { ChevronDown } from './Icons';

export default function MobileMenu() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.ui.mobileMenuOpen);
  const panelRef = useRef(null);
  const innerRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [openSub, setOpenSub] = useState(null);
  const [current, setCurrent] = useState('support');

  const items = useMemo(
    () =>
      navItems.map((item, index) => ({
        ...item,
        active: index === 0,
      })),
    [],
  );

  // Открытие/закрытие панели и анимация подменю через jQuery.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;
    const $panel = $(panel);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduceMotion ? 0 : 320;

    const getPanelHeight = () => {
      const bar = document.getElementById('site-header');
      const barHeight = bar ? bar.getBoundingClientRect().height : 56;
      return Math.max(260, Math.min(window.innerHeight * 0.8, window.innerHeight - barHeight - 96));
    };

    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      document.body.classList.add('menu-open');
      setOpenSub('admin');
      $panel.stop(true, true).show();
      if (reduceMotion) {
        $panel.css({ height: getPanelHeight() });
      } else {
        $panel.css({ height: 0 }).animate({ height: getPanelHeight() }, duration);
      }
      const focusTimer = window.setTimeout(() => {
        const firstLink = panel.querySelector('a, button');
        if (firstLink) firstLink.focus({ preventScroll: true });
      }, 40);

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
    if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
      const burger = document.querySelector('.burger');
      (burger || previousFocusRef.current).focus({ preventScroll: true });
    }
    return undefined;
  }, [isOpen, dispatch]);

  // Плавное раскрытие/сворачивание вложенных списков (jQuery slideToggle).
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduceMotion ? 0 : 260;
    const subs = panel.querySelectorAll('.mobile-menu__sub');
    subs.forEach((sub) => {
      const $sub = $(sub);
      const shouldOpen = isOpen && sub.dataset.sub === openSub;
      if (shouldOpen && !$sub.is(':visible')) {
        $sub.stop(true, true).hide().slideDown(duration);
      } else if (!shouldOpen && $sub.is(':visible')) {
        $sub.stop(true, true).slideUp(duration);
      }
    });
  }, [openSub, isOpen]);

  useEffect(
    () => () => {
      document.body.classList.remove('menu-open');
    },
    [],
  );

  const handleLinkClick = (event, item) => {
    if (item.children?.length) {
      event.preventDefault();
      setOpenSub((prev) => (prev === item.id ? null : item.id));
      return;
    }
    setCurrent(item.id);
    dispatch(setMobileMenuOpen(false));
  };

  return (
    <>
      <div
        className={`mobile-menu__backdrop${isOpen ? ' is-open' : ''}`}
        aria-hidden="true"
        onClick={() => dispatch(setMobileMenuOpen(false))}
      />
      <nav
        id="mobile-menu"
        className="mobile-menu"
        ref={panelRef}
        style={{ display: 'none' }}
        aria-label="Мобильная навигация"
        aria-hidden={!isOpen}
      >
        <div className="mobile-menu__inner" ref={innerRef}>
          <ul className="mobile-menu__list">
            {items.map((item) => {
              const expanded = openSub === item.id;
              const hasChildren = Boolean(item.children?.length);
              return (
                <li key={item.id} className="mobile-menu__item">
                  {hasChildren ? (
                    <button
                      type="button"
                      className={`mobile-menu__link mobile-menu__toggle${expanded ? ' is-expanded' : ''}`}
                      aria-expanded={expanded}
                      onClick={(event) => handleLinkClick(event, item)}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="mobile-menu__chevron" />
                    </button>
                  ) : (
                    <a
                      className={`mobile-menu__link${item.active || current === item.id ? ' is-active' : ''}`}
                      href={item.href}
                      onClick={(event) => handleLinkClick(event, item)}
                    >
                      {item.label}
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
        </div>
      </nav>
    </>
  );
}
