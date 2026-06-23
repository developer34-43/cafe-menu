import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, ShoppingCart, Sun, Moon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const languages = [
  { code: 'en' as const, label: 'EN', flag: 'EN' },
  { code: 'hi' as const, label: 'Hi', flag: 'HI' },
  { code: 'fr' as const, label: 'FR', flag: 'FR' },
  { code: 'es' as const, label: 'ES', flag: 'ES' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const { itemCount, setCartOpen } = useCart();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const isLight = theme === 'light';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const navBg = scrolled
    ? isLight ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-gold/10' : 'bg-[#0f0f0f]/95 backdrop-blur-xl shadow-2xl shadow-black/30 border-b border-gold/10'
    : 'bg-transparent';
  const linkColor = isLight ? 'text-gray-700 hover:text-gold' : 'text-ivory/80 hover:text-gold';

  return (
    <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full gold-gradient-bg flex items-center justify-center text-matte-black font-display font-bold text-lg sm:text-xl group-hover:scale-110 transition-transform">M</div>
            <div className="hidden sm:block">
              <h1 className="font-display text-lg sm:text-xl text-gold tracking-wider">MAISON DOREE</h1>
              <p className="text-[9px] tracking-[0.3em] text-gold/50 uppercase -mt-0.5">Fine Dining</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {[['/', t('nav.home')], ['/menu', t('nav.menu')], ['/reserve', t('nav.reserve')], ['/about', 'About'], ['/offers', 'Offers']].map(([path, label]) => (
              <Link key={path as string} to={path as string} className={`text-sm tracking-wider transition-colors uppercase ${linkColor}`}>{label}</Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className={`p-2 rounded-full border transition-colors ${isLight ? 'border-gray-200 text-gray-600' : 'border-gold/20 text-gold/70'}`}>
              {isLight ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <div className="relative">
              <button onClick={() => setLangOpen(!langOpen)} className={`flex items-center gap-1 p-2 transition-colors ${isLight ? 'text-gray-600' : 'text-gold/70'}`}>
                <Globe size={16} /><span className="text-[10px] font-medium">{lang.toUpperCase()}</span>
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className={`absolute right-0 mt-2 rounded-xl py-2 min-w-[100px] shadow-xl ${isLight ? 'bg-white border border-gray-200' : 'glass-card'}`}>
                    {languages.map(l => (
                      <button key={l.code} onClick={() => { setLang(l.code); setLangOpen(false); }} className={`w-full text-left px-4 py-2 text-sm hover:bg-gold/10 transition-colors ${lang === l.code ? 'text-gold' : isLight ? 'text-gray-700' : 'text-ivory/70'}`}>{l.flag}</button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={() => setCartOpen(true)} className={`relative p-2 rounded-full border transition-colors ${isLight ? 'border-gray-200 text-gray-600' : 'border-gold/20 text-gold/70'}`}>
              <ShoppingCart size={18} />
              {itemCount > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full gold-gradient-bg text-matte-black text-[10px] font-bold flex items-center justify-center">{itemCount}</span>}
            </button>

            <button onClick={() => setMobileOpen(!mobileOpen)} className={`md:hidden p-2 ${isLight ? 'text-gray-700' : 'text-gold'}`}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className={`md:hidden border-t border-gold/10 ${isLight ? 'bg-white/98 backdrop-blur-xl' : 'bg-[#0f0f0f]/98 backdrop-blur-xl'}`}>
            <div className="px-6 py-6 space-y-4">
              {[['/', t('nav.home')], ['/menu', t('nav.menu')], ['/reserve', t('nav.reserve')], ['/about', 'About'], ['/gallery', 'Gallery'], ['/offers', 'Offers'], ['/events', 'Events'], ['/contact', 'Contact']].map(([path, label]) => (
                <Link key={path as string} to={path as string} className={`block text-lg font-display tracking-wider transition-colors ${isLight ? 'text-gray-800 hover:text-gold' : 'text-ivory/90 hover:text-gold'}`}>{label}</Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
