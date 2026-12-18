import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  mobileMenuOpen: false,
  modal: {
    isOpen: false,
    phase: 'closed', // closed | opening | open | closing
    origin: null, // { x, y, width, height } — координаты нажатой кнопки
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setMobileMenuOpen(state, action) {
      state.mobileMenuOpen = action.payload;
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    openModal(state, action) {
      state.mobileMenuOpen = false;
      state.modal.isOpen = true;
      state.modal.phase = 'opening';
      state.modal.origin = action.payload?.origin ?? null;
    },
    setModalPhase(state, action) {
      state.modal.phase = action.payload;
    },
    requestCloseModal(state) {
      if (state.modal.isOpen && state.modal.phase !== 'closing') {
        state.modal.phase = 'closing';
      }
    },
    finishCloseModal(state) {
      state.modal.isOpen = false;
      state.modal.phase = 'closed';
      state.modal.origin = null;
    },
  },
});

export const {
  setMobileMenuOpen,
  toggleMobileMenu,
  openModal,
  setModalPhase,
  requestCloseModal,
  finishCloseModal,
} = uiSlice.actions;

export default uiSlice.reducer;
