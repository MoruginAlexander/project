import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  finishCloseModal,
  openModal,
  requestCloseModal,
  setModalPhase,
} from '../store/uiSlice';
import { CloseIcon } from './Icons';
import ContactForm from './ContactForm';

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ContactModal() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isOpen, phase, origin } = useSelector((state) => state.ui.modal);

  const overlayRef = useRef(null);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const rafRef = useRef(0);
  const progressRef = useRef(0);
  const vectorRef = useRef({ dx: 0, dy: 24, scale: 0.92 });
  const originRef = useRef(origin);
  const previousFocusRef = useRef(null);
  originRef.current = origin;

  const applyProgress = useCallback((t) => {
    const dialog = dialogRef.current;
    const overlay = overlayRef.current;
    if (!dialog || !overlay) return;
    const { dx, dy, scale } = vectorRef.current;
    const currentScale = scale + (1 - scale) * t;
    dialog.style.transform = `translate3d(${(dx * (1 - t)).toFixed(2)}px, ${(
      dy * (1 - t)
    ).toFixed(2)}px, 0) scale(${currentScale.toFixed(4)})`;
    dialog.style.opacity = String(0.2 + 0.8 * t);
    overlay.style.opacity = String(t);
    progressRef.current = t;
  }, []);

  const runAnimation = useCallback(
    (from, to, duration, onDone) => {
      window.cancelAnimationFrame(rafRef.current);
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion || duration <= 0) {
        applyProgress(to);
        onDone();
        return;
      }
      const startedAt = performance.now();
      const tick = (now) => {
        const raw = Math.min(1, (now - startedAt) / duration);
        const eased = easeOutCubic(raw);
        applyProgress(from + (to - from) * eased);
        if (raw < 1) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          rafRef.current = 0;
          onDone();
        }
      };
      rafRef.current = window.requestAnimationFrame(tick);
    },
    [applyProgress],
  );

  const closeModal = useCallback(() => {
    dispatch(requestCloseModal());
  }, [dispatch]);

  // Монтирование: синхронизируем состояние (прямой заход на /contact) и блокируем скролл.
  useLayoutEffect(() => {
    if (!isOpen) {
      dispatch(openModal({ origin: null }));
    }
    previousFocusRef.current = document.activeElement;
    document.body.classList.add('modal-open');

    return () => {
      window.cancelAnimationFrame(rafRef.current);
      document.body.classList.remove('modal-open');
      dispatch(finishCloseModal());
      const previous = previousFocusRef.current;
      const fallback = document.querySelector('.tariff__btn');
      const target = previous && document.contains(previous) ? previous : fallback;
      if (target && typeof target.focus === 'function') {
        target.focus({ preventScroll: true });
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Анимация открытия через requestAnimationFrame.
  useLayoutEffect(() => {
    if (phase !== 'opening') return undefined;
    const dialog = dialogRef.current;
    const overlay = overlayRef.current;
    if (!dialog || !overlay) return undefined;

    dialog.style.transform = 'none';
    dialog.style.opacity = '0';
    overlay.style.opacity = '0';
    const endRect = dialog.getBoundingClientRect();
    const button = originRef.current;

    if (button && button.width > 0 && button.height > 0 && endRect.width > 0) {
      const buttonCx = button.x + button.width / 2;
      const buttonCy = button.y + button.height / 2;
      const dialogCx = endRect.left + endRect.width / 2;
      const dialogCy = endRect.top + endRect.height / 2;
      const ratio = Math.min(button.width / endRect.width, button.height / endRect.height);
      vectorRef.current = {
        dx: buttonCx - dialogCx,
        dy: buttonCy - dialogCy,
        scale: Math.min(0.92, Math.max(0.32, ratio * 1.7)),
      };
    } else {
      vectorRef.current = { dx: 0, dy: 26, scale: 0.92 };
    }

    applyProgress(0);
    runAnimation(0, 1, 460, () => dispatch(setModalPhase('open')));

    const focusTimer = window.setTimeout(() => {
      const first = dialog.querySelector(FOCUSABLE);
      if (first) first.focus({ preventScroll: true });
    }, 80);

    return () => {
      window.clearTimeout(focusTimer);
      window.cancelAnimationFrame(rafRef.current);
    };
  }, [phase, applyProgress, runAnimation, dispatch]);

  // Анимация закрытия через requestAnimationFrame.
  useEffect(() => {
    if (phase !== 'closing') return undefined;
    const finish = () => {
      dispatch(finishCloseModal());
      if (location.state?.fromCta) {
        navigate(-1);
      } else {
        navigate('/', { replace: true });
      }
    };
    runAnimation(progressRef.current, 0, 300, finish);
    return () => window.cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  // Клавиатура: Escape закрывает, Tab не выходит за пределы диалога.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(dialog.querySelectorAll(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [closeModal]);

  return (
    <div
      className="modal"
      ref={overlayRef}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeModal();
      }}
    >
      <div
        className="modal__dialog"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          type="button"
          className="modal__close"
          ref={closeButtonRef}
          onClick={closeModal}
          aria-label="Закрыть окно"
        >
          <CloseIcon />
        </button>

        <div className="modal__head">
          <p className="modal__eyebrow">ПАР · кофейная обжарка</p>
          <h2 className="modal__title" id="modal-title">
            Подберём кофе под ваш вкус
          </h2>
          <p className="modal__subtitle">
            Оставьте контакты — ответим в течение рабочего дня, поможем выбрать зерно и помол под ваш
            способ заваривания.
          </p>
        </div>

        <ContactForm formId="modal" idPrefix="modal" />
      </div>
    </div>
  );
}
