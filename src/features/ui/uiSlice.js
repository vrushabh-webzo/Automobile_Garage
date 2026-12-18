// src/features/ui/uiSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { STORAGE_KEYS } from '@/utils/constants';

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
};

const getInitialLang = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.LANG);
    if (saved === 'en' || saved === 'hi' || saved === 'gu') return saved;
  } catch {
    // ignore
  }
  return 'en';
};

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    theme: getInitialTheme(),
    lang: getInitialLang(),
    mobileDrawerOpen: false,
    rsaModalOpen: false,
    initialLoaderDone: false,
  },
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setTheme(state, action) {
      state.theme = action.payload;
    },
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
  toggleTheme,
  setTheme,
  setLang,
  setMobileDrawerOpen,
  setRsaModalOpen,
  setInitialLoaderDone,
} = uiSlice.actions;

export default uiSlice.reducer;
