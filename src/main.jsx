// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/App';
import { store } from '@/app/store';
import { fetchServices } from '@/features/services/servicesSlice';
import { fetchPackages } from '@/features/packages/packagesSlice';
import { fetchReviews } from '@/features/reviews/reviewsSlice';
import { fetchOffers } from '@/features/offers/offersSlice';
import { fetchInitialJobs } from '@/features/jobs/jobsSlice';
import '@/index.css';

// Hydrate initial workshop catalog & live jobs
store.dispatch(fetchServices());
store.dispatch(fetchPackages());
store.dispatch(fetchReviews());
store.dispatch(fetchOffers());
store.dispatch(fetchInitialJobs());

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
