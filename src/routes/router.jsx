// src/routes/router.jsx
import { lazy, Suspense, useEffect } from 'react';
import { createBrowserRouter, useLocation } from 'react-router';
import { Layout } from '@/components/layout/Layout';
import { ProtectedRoute } from '@/routes/ProtectedRoute';

const HomePage = lazy(() => import('@/pages/HomePage'));
const ServicesPage = lazy(() => import('@/pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('@/pages/ServiceDetailPage'));
const PackagesPage = lazy(() => import('@/pages/PackagesPage'));
const BookPage = lazy(() => import('@/pages/BookPage'));
const TrackPage = lazy(() => import('@/pages/TrackPage'));
const DashboardPage = lazy(() => import('@/pages/DashboardPage'));
const LoginPage = lazy(() => import('@/pages/AuthPages').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('@/pages/AuthPages').then((m) => ({ default: m.RegisterPage })));
const GalleryPage = lazy(() => import('@/pages/SecondaryPages').then((m) => ({ default: m.GalleryPage })));
const AboutPage = lazy(() => import('@/pages/SecondaryPages').then((m) => ({ default: m.AboutPage })));
const BlogListPage = lazy(() => import('@/pages/SecondaryPages').then((m) => ({ default: m.BlogListPage })));
const BlogDetailPage = lazy(() => import('@/pages/SecondaryPages').then((m) => ({ default: m.BlogDetailPage })));
const ContactPage = lazy(() => import('@/pages/SecondaryPages').then((m) => ({ default: m.ContactPage })));
const OffersPage = lazy(() => import('@/pages/SecondaryPages').then((m) => ({ default: m.OffersPage })));
const NotFoundPage = lazy(() => import('@/pages/SecondaryPages').then((m) => ({ default: m.NotFoundPage })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function SuspenseWrap({ children }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1320px] px-4 py-20 text-center font-mono text-xs uppercase text-[var(--text-muted)]">
          Loading Workshop Module...
        </div>
      }
    >
      <ScrollToTop />
      {children}
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <SuspenseWrap><HomePage /></SuspenseWrap> },
      { path: 'services', element: <SuspenseWrap><ServicesPage /></SuspenseWrap> },
      { path: 'services/:slug', element: <SuspenseWrap><ServiceDetailPage /></SuspenseWrap> },
      { path: 'packages', element: <SuspenseWrap><PackagesPage /></SuspenseWrap> },
      { path: 'book', element: <SuspenseWrap><BookPage /></SuspenseWrap> },
      { path: 'track', element: <SuspenseWrap><TrackPage /></SuspenseWrap> },
      { path: 'gallery', element: <SuspenseWrap><GalleryPage /></SuspenseWrap> },
      { path: 'about', element: <SuspenseWrap><AboutPage /></SuspenseWrap> },
      { path: 'blog', element: <SuspenseWrap><BlogListPage /></SuspenseWrap> },
      { path: 'blog/:slug', element: <SuspenseWrap><BlogDetailPage /></SuspenseWrap> },
      { path: 'contact', element: <SuspenseWrap><ContactPage /></SuspenseWrap> },
      { path: 'offers', element: <SuspenseWrap><OffersPage /></SuspenseWrap> },
      { path: 'login', element: <SuspenseWrap><LoginPage /></SuspenseWrap> },
      { path: 'register', element: <SuspenseWrap><RegisterPage /></SuspenseWrap> },
      {
        path: 'dashboard',
        element: (
          <ProtectedRoute>
            <SuspenseWrap><DashboardPage /></SuspenseWrap>
          </ProtectedRoute>
        ),
      },
      { path: '*', element: <SuspenseWrap><NotFoundPage /></SuspenseWrap> },
    ],
  },
]);
