import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

// Боевой endpoint Formspree для заявок с лендинга.
// При необходимости переопределяется переменной окружения VITE_FORM_ENDPOINT.
export const FORM_ENDPOINT =
  import.meta.env.VITE_FORM_ENDPOINT || 'https://formspree.io/f/xvkrbavl';

const emptyValues = {
  name: '',
  phone: '',
  email: '',
  comment: '',
  consent: false,
  captcha: false,
};

const createFormState = () => ({
  values: { ...emptyValues },
  errors: {},
  touched: {},
  status: 'idle', // idle | loading | success | error
  error: '',
});

const initialState = {
  forms: {
    page: createFormState(),
    modal: createFormState(),
  },
};

export const validateContact = (values) => {
  const errors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();
  const email = values.email.trim();
  const digits = phone.replace(/\D/g, '');

  if (!name) {
    errors.name = 'Пожалуйста, укажите ваше имя';
  } else if (name.length < 2) {
    errors.name = 'Имя должно содержать не менее 2 символов';
  }

  if (!phone) {
    errors.phone = 'Пожалуйста, укажите телефон';
  } else if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Укажите корректный номер телефона';
  }

  if (!email) {
    errors.email = 'Пожалуйста, укажите e-mail';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Укажите корректный e-mail';
  }

  if (!values.consent) {
    errors.consent = 'Необходимо согласие на обработку персональных данных';
  }

  if (!values.captcha) {
    errors.captcha = 'Подтвердите, что вы не робот';
  }

  return errors;
};

export const submitContact = createAsyncThunk(
  'contact/submit',
  async (formId, { getState, dispatch, rejectWithValue }) => {
    const form = getState().contact.forms[formId];
    const errors = validateContact(form.values);

    if (Object.keys(errors).length > 0) {
      dispatch(setErrors({ formId, errors }));
      dispatch(setTouchedAll(formId));
      return rejectWithValue({ validation: true, errors });
    }

    dispatch(setStatus({ formId, status: 'loading', error: '' }));

    try {
      const payload = {
        form: formId,
        name: form.values.name.trim(),
        phone: form.values.phone.trim(),
        email: form.values.email.trim(),
        comment: form.values.comment.trim(),
        consent: form.values.consent,
        page: window.location.href,
        sentAt: new Date().toISOString(),
      };

      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      dispatch(submitSucceeded(formId));
      try {
        window.localStorage.removeItem(`drupal-coder:draft:${formId}`);
      } catch {
        /* localStorage может быть недоступен */
      }
      return payload;
    } catch {
      const message =
        'Не удалось отправить заявку. Проверьте подключение к интернету и попробуйте отправить форму ещё раз.';
      dispatch(setStatus({ formId, status: 'error', error: message }));
      return rejectWithValue({ validation: false, message });
    }
  },
);

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    setField(state, action) {
      const { formId, field, value } = action.payload;
      const form = state.forms[formId];
      if (!form) return;
      form.values[field] = value;
      if (form.errors[field]) {
        delete form.errors[field];
      }
      if (form.status === 'success' || form.status === 'error') {
        form.status = 'idle';
        form.error = '';
      }
    },
    setTouched(state, action) {
      const { formId, field } = action.payload;
      const form = state.forms[formId];
      if (form) form.touched[field] = true;
    },
    setTouchedAll(state, action) {
      const formId = action.payload;
      const form = state.forms[formId];
      if (!form) return;
      form.touched = {
        name: true,
        phone: true,
        email: true,
        consent: true,
        captcha: true,
      };
    },
    setErrors(state, action) {
      const { formId, errors } = action.payload;
      const form = state.forms[formId];
      if (form) form.errors = errors;
    },
    setStatus(state, action) {
      const { formId, status, error = '' } = action.payload;
      const form = state.forms[formId];
      if (!form) return;
      form.status = status;
      form.error = error;
    },
    submitSucceeded(state, action) {
      const formId = action.payload;
      const form = state.forms[formId];
      if (!form) return;
      form.values = { ...emptyValues };
      form.errors = {};
      form.touched = {};
      form.status = 'success';
      form.error = '';
    },
    hydrateDraft(state, action) {
      const { formId, values } = action.payload;
      const form = state.forms[formId];
      if (!form || !values) return;
      form.values = { ...emptyValues, ...values, captcha: false };
    },
    resetForm(state, action) {
      const formId = action.payload;
      state.forms[formId] = createFormState();
    },
  },
});

export const {
  setField,
  setTouched,
  setTouchedAll,
  setErrors,
  setStatus,
  submitSucceeded,
  hydrateDraft,
  resetForm,
} = contactSlice.actions;

export default contactSlice.reducer;
