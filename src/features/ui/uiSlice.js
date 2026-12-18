// src/features/ui/uiSlice.js
import { createSlice } from '@reduxjs/toolkit';

const getInitialLang = () => 'en';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    lang: getInitialLang(),
    mobileDrawerOpen: false,
    rsaModalOpen: false,
    initialLoaderDone: false,
  },
  reducers: {
    setLang(state, action) {
      state.lang = action.payload;
    },
    setMobileDrawerOpen(state, action) {
      state.mobileDrawerOpen = action.payload;
    },
    setRsaModalOpen(state, action) {
      state.rsaModalOpen = action.payload;
    },
    setInitialLoaderDone(state) {
      state.initialLoaderDone = true;
    },
  },
});

export const {
  setLang,
  setMobileDrawerOpen,
  setRsaModalOpen,
  setInitialLoaderDone,
} = uiSlice.actions;

export default uiSlice.reducer;
