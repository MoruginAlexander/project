import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';

import '@fontsource/unbounded/cyrillic-500.css';
import '@fontsource/unbounded/latin-500.css';
import '@fontsource/unbounded/cyrillic-600.css';
import '@fontsource/unbounded/latin-600.css';
import '@fontsource/unbounded/cyrillic-700.css';
import '@fontsource/unbounded/latin-700.css';
import '@fontsource/manrope/cyrillic-400.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/cyrillic-500.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/cyrillic-600.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/cyrillic-700.css';
import '@fontsource/manrope/latin-700.css';
import './styles/index.css';

import { store } from './store';
import Home from './pages/Home';
import PrivacyPage from './pages/PrivacyPage';
import ContactModal from './components/ContactModal';

const rawBase = import.meta.env.BASE_URL || '/';
const basename = rawBase === './' || rawBase === '/' ? '/' : rawBase.replace(/\/$/, '');

function HomeLayout() {
  return (
    <>
      <Home />
      <Outlet />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<HomeLayout />}>
        <Route index element={null} />
        <Route path="contact" element={<ContactModal />} />
      </Route>
      <Route path="privacy" element={<PrivacyPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </Provider>,
);
