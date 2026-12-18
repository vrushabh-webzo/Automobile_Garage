// src/app/listenerMiddleware.js
import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import { toggleTheme, setTheme, setLang } from '@/features/ui/uiSlice';
import {
  loginUser,
  registerUser,
  logout,
  demoLoginAsCustomer,
  demoLoginAsAdmin,
} from '@/features/auth/authSlice';
import {
  updateVehicleDraft,
  toggleServiceInDraft,
  setPackageInDraft,
  updateScheduleDraft,
  updateContactDraft,
  resetBookingDraft,
  submitBooking,
} from '@/features/booking/bookingSlice';
import { STORAGE_KEYS } from '@/utils/constants';

export const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  matcher: isAnyOf(toggleTheme, setTheme),
  effect: (_action, listenerApi) => {
    const theme = listenerApi.getState().ui.theme;
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      // ignore
    }
    document.documentElement.classList.toggle('dark', theme === 'dark');
  },
});

listenerMiddleware.startListening({
  matcher: isAnyOf(setLang),
  effect: (action) => {
    try {
      localStorage.setItem(STORAGE_KEYS.LANG, action.payload);
    } catch {
      // ignore
    }
  },
});

listenerMiddleware.startListening({
  matcher: isAnyOf(
    loginUser.fulfilled,
    registerUser.fulfilled,
    logout,
    demoLoginAsCustomer,
    demoLoginAsAdmin
  ),
  effect: (_action, listenerApi) => {
    const { user, token } = listenerApi.getState().auth;
    try {
      if (user && token) {
        localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify({ user, token }));
      } else {
        localStorage.removeItem(STORAGE_KEYS.AUTH);
      }
    } catch {
      // ignore
    }
  },
});

listenerMiddleware.startListening({
  matcher: isAnyOf(
    updateVehicleDraft,
    toggleServiceInDraft,
    setPackageInDraft,
    updateScheduleDraft,
    updateContactDraft,
    resetBookingDraft,
    submitBooking.fulfilled
  ),
  effect: (_action, listenerApi) => {
    const draft = listenerApi.getState().booking.draft;
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKING_DRAFT, JSON.stringify(draft));
    } catch {
      // ignore
    }
  },
});
