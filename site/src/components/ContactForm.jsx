import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  hydrateDraft,
  setErrors,
  setField,
  setTouched,
  submitContact,
  validateContact,
} from '../store/contactSlice';
import { SpinnerIcon } from './Icons';
import Captcha from './Captcha';

const DRAFT_PREFIX = 'par-coffee:draft:';

function readDraft(formId) {
  try {
    const raw = window.localStorage.getItem(`${DRAFT_PREFIX}${formId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export default function ContactForm({ formId, idPrefix }) {
  const dispatch = useDispatch();
  const form = useSelector((state) => state.contact.forms[formId]);
  const hydratedRef = useRef(false);
  const { values, errors, touched, status, error } = form;
  const isLoading = status === 'loading';

  // Восстанавливаем сохранённый черновик из LocalStorage при первом открытии.
  useEffect(() => {
    if (hydratedRef.current) return;
    hydratedRef.current = true;
    const draft = readDraft(formId);
    if (!draft) return;
    const hasStoredValues =
      values.name || values.phone || values.email || values.comment;
    if (!hasStoredValues) {
      dispatch(
        hydrateDraft({
          formId,
          values: {
            name: draft.name || '',
            phone: draft.phone || '',
            email: draft.email || '',
            comment: draft.comment || '',
            consent: Boolean(draft.consent),
          },
        }),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, formId]);

  // Сохраняем введённые значения, чтобы они не потерялись при перезагрузке.
  useEffect(() => {
    if (!hydratedRef.current) return;
    if (status === 'loading') return;
    try {
      const hasValues = values.name || values.phone || values.email || values.comment || values.consent;
      if (hasValues) {
        window.localStorage.setItem(
          `${DRAFT_PREFIX}${formId}`,
          JSON.stringify({
            name: values.name,
            phone: values.phone,
            email: values.email,
            comment: values.comment,
            consent: values.consent,
          }),
        );
      } else {
        window.localStorage.removeItem(`${DRAFT_PREFIX}${formId}`);
      }
    } catch {
      /* localStorage может быть отключён */
    }
  }, [values, status, formId]);

  const handleChange = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    dispatch(setField({ formId, field, value }));
    if (touched[field]) {
      const nextValues = { ...values, [field]: value };
      dispatch(setErrors({ formId, errors: validateContact(nextValues) }));
    }
  };

  const handleBlur = (field) => () => {
    dispatch(setTouched({ formId, field }));
    dispatch(setErrors({ formId, errors: validateContact(values) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isLoading) return;
    dispatch(submitContact(formId));
  };

  const fieldError = (field) => (touched[field] && errors[field] ? errors[field] : '');

  const nameId = `${idPrefix}-name`;
  const phoneId = `${idPrefix}-phone`;
  const emailId = `${idPrefix}-email`;
  const commentId = `${idPrefix}-comment`;
  const consentId = `${idPrefix}-consent`;

  return (
    <form
      className={`contact-form contact-form--${idPrefix}`}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Форма заявки на подбор кофе"
    >
      <div className="form-field">
        <label className="visually-hidden" htmlFor={nameId}>
          Ваше имя
        </label>
        <input
          id={nameId}
          name="name"
          type="text"
          className={`form-input${fieldError('name') ? ' has-error' : ''}`}
          placeholder="Ваше имя"
          autoComplete="name"
          value={values.name}
          onChange={handleChange('name')}
          onBlur={handleBlur('name')}
          disabled={isLoading}
          aria-invalid={Boolean(fieldError('name'))}
          aria-describedby={fieldError('name') ? `${nameId}-error` : undefined}
        />
        {fieldError('name') && (
          <p className="form__error" id={`${nameId}-error`} role="alert">
            {fieldError('name')}
          </p>
        )}
      </div>

      <div className="form-field">
        <label className="visually-hidden" htmlFor={phoneId}>
          Телефон
        </label>
        <input
          id={phoneId}
          name="phone"
          type="tel"
          inputMode="tel"
          className={`form-input${fieldError('phone') ? ' has-error' : ''}`}
          placeholder="Телефон"
          autoComplete="tel"
          value={values.phone}
          onChange={handleChange('phone')}
          onBlur={handleBlur('phone')}
          disabled={isLoading}
          aria-invalid={Boolean(fieldError('phone'))}
          aria-describedby={fieldError('phone') ? `${phoneId}-error` : undefined}
        />
        {fieldError('phone') && (
          <p className="form__error" id={`${phoneId}-error`} role="alert">
            {fieldError('phone')}
          </p>
        )}
      </div>

      <div className="form-field">
        <label className="visually-hidden" htmlFor={emailId}>
          E-mail
        </label>
        <input
          id={emailId}
          name="email"
          type="email"
          inputMode="email"
          className={`form-input${fieldError('email') ? ' has-error' : ''}`}
          placeholder="E-mail"
          autoComplete="email"
          value={values.email}
          onChange={handleChange('email')}
          onBlur={handleBlur('email')}
          disabled={isLoading}
          aria-invalid={Boolean(fieldError('email'))}
          aria-describedby={fieldError('email') ? `${emailId}-error` : undefined}
        />
        {fieldError('email') && (
          <p className="form__error" id={`${emailId}-error`} role="alert">
            {fieldError('email')}
          </p>
        )}
      </div>

      <div className="form-field">
        <label className="visually-hidden" htmlFor={commentId}>
          Комментарий и вкусовые предпочтения
        </label>
        <textarea
          id={commentId}
          name="comment"
          className="form-input form-textarea"
          placeholder="Комментарий: что любите пить и как завариваете?"
          rows="4"
          value={values.comment}
          onChange={handleChange('comment')}
          onBlur={handleBlur('comment')}
          disabled={isLoading}
        />
      </div>

      <div className="form-consent">
        <label className="form-consent__label" htmlFor={consentId}>
          <input
            id={consentId}
            name="consent"
            type="checkbox"
            className={`form-checkbox${fieldError('consent') ? ' has-error' : ''}`}
            checked={values.consent}
            onChange={handleChange('consent')}
            onBlur={handleBlur('consent')}
            disabled={isLoading}
            aria-invalid={Boolean(fieldError('consent'))}
            aria-describedby={fieldError('consent') ? `${consentId}-error` : undefined}
          />
          <span className="form-consent__text">
            Отправляя заявку, я даю согласие на{' '}
            <Link className="form__link" to="/privacy">
              обработку своих персональных данных
            </Link>
            <span className="form-required" aria-hidden="true">
              *
            </span>
          </span>
        </label>
        {fieldError('consent') && (
          <p className="form__error" id={`${consentId}-error`} role="alert">
            {fieldError('consent')}
          </p>
        )}
      </div>

      <Captcha
        checked={values.captcha}
        onChange={(checked) => {
          dispatch(setField({ formId, field: 'captcha', value: checked }));
          if (checked && touched.captcha) {
            const nextErrors = validateContact({ ...values, captcha: true });
            dispatch(setErrors({ formId, errors: nextErrors }));
          }
        }}
        disabled={isLoading}
        error={fieldError('captcha')}
        errorId={`${idPrefix}-captcha-error`}
      />

      <button type="submit" className="form-submit" disabled={isLoading} aria-busy={isLoading}>
        {isLoading ? (
          <>
            <SpinnerIcon className="form-submit__spinner" />
            <span>Отправляем...</span>
          </>
        ) : (
          <span>Отправить заявку</span>
        )}
      </button>

      <div className="form-messages" aria-live="polite">
        {status === 'success' && (
          <p className="form-message form-message--success" role="status">
            Спасибо! Заявка отправлена. Мы ответим в течение рабочего дня и поможем собрать первую
            корзину.
          </p>
        )}
        {status === 'error' && error && (
          <p className="form-message form-message--error" role="alert">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
