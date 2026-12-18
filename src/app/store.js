// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import { listenerMiddleware } from '@/app/listenerMiddleware';
import uiReducer from '@/features/ui/uiSlice';
import authReducer from '@/features/auth/authSlice';
import servicesReducer from '@/features/services/servicesSlice';
import packagesReducer from '@/features/packages/packagesSlice';
import bookingReducer from '@/features/booking/bookingSlice';
import jobsReducer from '@/features/jobs/jobsSlice';
import reviewsReducer from '@/features/reviews/reviewsSlice';
import offersReducer from '@/features/offers/offersSlice';
import carsReducer from '@/features/cars/carsSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    auth: authReducer,
    services: servicesReducer,
    packages: packagesReducer,
    booking: bookingReducer,
    jobs: jobsReducer,
    reviews: reviewsReducer,
    offers: offersReducer,
    cars: carsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});
