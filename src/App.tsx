import { Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import ReservePage from './pages/ReservePage';
import QRPage from './pages/QRPage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import OffersPage from './pages/OffersPage';
import EventsPage from './pages/EventsPage';
import ContactPage from './pages/ContactPage';
import LoyaltyPage from './pages/LoyaltyPage';

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <CartProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<MenuPage />} />
                <Route path="/menu/:categoryId" element={<MenuPage />} />
                <Route path="/reserve" element={<ReservePage />} />
                <Route path="/qr" element={<QRPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/offers" element={<OffersPage />} />
                <Route path="/events" element={<EventsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/loyalty" element={<LoyaltyPage />} />
              </Routes>
            </main>
            <Footer />
            <CartDrawer />
          </div>
        </CartProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
