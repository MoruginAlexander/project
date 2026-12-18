import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { openModal } from '../store/uiSlice';

/**
 * Открывает модальную форму на маршруте /contact.
 * Запоминает координаты нажатой кнопки, чтобы анимация rAF
 * «вылетала» именно из неё.
 */
export function useOpenContactModal() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback(
    (event) => {
      const target = event?.currentTarget || event?.target;
      let origin = null;
      if (target && typeof target.getBoundingClientRect === 'function') {
        const rect = target.getBoundingClientRect();
        origin = {
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
        };
      }
      dispatch(openModal({ origin }));
      if (location.pathname !== '/contact') {
        navigate('/contact', { state: { fromCta: true } });
      }
    },
    [dispatch, navigate, location.pathname],
  );
}
