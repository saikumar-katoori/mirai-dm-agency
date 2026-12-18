import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import Work from './pages/Work';
import Services from './pages/Services';
import Clients from './pages/Clients';
import Contact from './pages/Contact';

function AppShell() {
  const location = useLocation();

  return (
    <div className="mirai-texture min-h-screen flex flex-col bg-mirai-bg text-mirai-text selection:bg-mirai-burgundy selection:text-mirai-text">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Loader />
      <ScrollToTop />
      <Navbar />

      <main id="main-content" className="flex-1">
        <PageTransition routeKey={location.pathname}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/services" element={<Services />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageTransition>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </HelmetProvider>
  );
}
