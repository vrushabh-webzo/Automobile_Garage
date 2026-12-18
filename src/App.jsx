// src/App.jsx
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router';
import { Toaster } from 'sonner';
import { store } from '@/app/store';
import { router } from '@/routes/router';

export default function App() {
  return (
    <Provider store={store}>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors closeButton />
    </Provider>
  );
}
