import { useEffect, useRef, useState } from 'react';
import { RecaptchaLogo } from './Icons';

/**
 * Визуально точная копия виджета reCAPTCHA v2 «Я не робот».
 * Работает автономно (без внешних ключей). При необходимости
 * заменяется на настоящий виджет Google в одном месте.
 */
export default function Captcha({ checked, onChange, disabled, error, errorId }) {
  const [verifying, setVerifying] = useState(false);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleToggle = () => {
    if (disabled || verifying) return;
    if (checked) {
      onChange(false);
      return;
    }
    setVerifying(true);
    timerRef.current = window.setTimeout(() => {
      setVerifying(false);
      onChange(true);
    }, 550);
  };

  return (
    <div className="captcha-wrap">
      <div
        className={`captcha${checked ? ' captcha--checked' : ''}${error ? ' captcha--error' : ''}`}
        role="checkbox"
        aria-checked={checked}
        aria-label="Я не робот"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        tabIndex={disabled ? -1 : 0}
        onClick={handleToggle}
        onKeyDown={(event) => {
          if (event.key === ' ' || event.key === 'Enter') {
            event.preventDefault();
            handleToggle();
          }
        }}
      >
        <span className="captcha__control">
          <span
            className={`captcha__box${checked ? ' is-checked' : ''}${verifying ? ' is-loading' : ''}`}
            aria-hidden="true"
          >
            {verifying && <span className="captcha__spinner" />}
            {checked && (
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
                <path
                  d="M1.5 7.2l4.6 4.6L16.5 1.5"
                  stroke="#1f8a3b"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </span>
          <span className="captcha__label">Я не робот</span>
        </span>
        <span className="captcha__brand" aria-hidden="true">
          <RecaptchaLogo />
          <span className="captcha__brand-name">reCAPTCHA</span>
          <span className="captcha__brand-links">Конфиденциальность - Условия использования</span>
        </span>
      </div>
      {error && (
        <p className="form__error form__error--captcha" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
