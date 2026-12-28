import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './lib/theme';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PortfolioDetailPage } from './pages/PortfolioDetailPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { FloatingSupport } from './components/FloatingSupport';
import { Layout } from './components/Layout';

const ContactPage = lazy(async () => ({ default: (await import('./pages/ContactPage')).ContactPage }));

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tentang-kami" element={<AboutPage />} />
          <Route path="/layanan" element={<ServicesPage />} />
          <Route path="/layanan/:slug" element={<ServiceDetailPage />} />
          <Route path="/portofolio" element={<PortfolioPage />} />
          <Route path="/portofolio/:slug" element={<PortfolioDetailPage />} />
          <Route path="/kontak" element={
            <Suspense fallback={<Layout><p role="status" className="mx-auto max-w-[1280px] px-5 pt-28">Memuat halaman kontak…</p></Layout>}>
              <ContactPage />
            </Suspense>
          } />
          <Route path="/kebijakan-privasi" element={<PrivacyPolicyPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <FloatingSupport />
      </BrowserRouter>
    </ThemeProvider>
  );
}
