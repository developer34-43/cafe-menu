import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0a0a0a] border-t border-gold/10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full gold-gradient-bg flex items-center justify-center text-matte-black font-display font-bold text-xl">M</div>
              <div>
                <h3 className="font-display text-gold text-lg tracking-wider">MAISON DORÉE</h3>
                <p className="text-[8px] tracking-[0.3em] text-gold/40 uppercase">Fine Dining & Lounge</p>
              </div>
            </div>
            <p className="text-ivory/40 text-sm font-elegant italic">{t('footer.tagline')}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-gold/80 text-sm tracking-wider uppercase mb-4">Explore</h4>
            <div className="space-y-2 text-sm text-ivory/40">
              <Link to="/menu" className="block hover:text-gold transition-colors">Menu</Link>
              <Link to="/about" className="block hover:text-gold transition-colors">About Us</Link>
              <Link to="/gallery" className="block hover:text-gold transition-colors">Gallery</Link>
              <Link to="/offers" className="block hover:text-gold transition-colors">Offers</Link>
              <Link to="/events" className="block hover:text-gold transition-colors">Events</Link>
              <Link to="/loyalty" className="block hover:text-gold transition-colors">Loyalty</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-gold/80 text-sm tracking-wider uppercase mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-ivory/40">
              <p>+91 98765 43210</p>
              <p>hello@maisondoree.com</p>
              <p>42 Luxury Lane, Mumbai</p>
              <Link to="/contact" className="block hover:text-gold transition-colors mt-2">Contact Form →</Link>
            </div>
          </div>

          {/* Social & More */}
          <div>
            <h4 className="font-display text-gold/80 text-sm tracking-wider uppercase mb-4">Follow Us</h4>
            <div className="flex gap-3 mb-6">
              {['Instagram', 'Facebook', 'Twitter'].map(s => (
                <span key={s} className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold/60 hover:bg-gold/10 hover:text-gold transition-all cursor-pointer text-xs">
                  {s[0]}
                </span>
              ))}
            </div>
            <h4 className="font-display text-gold/80 text-sm tracking-wider uppercase mb-3">Hours</h4>
            <div className="space-y-1 text-xs text-ivory/40">
              <p>Mon - Fri: 11am – 11pm</p>
              <p>Saturday: 10am – 12am</p>
              <p>Sunday: 10am – 11pm</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gold/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-ivory/20 text-xs tracking-wider">© 2026 Maison Dorée. All rights reserved. Crafted with excellence.</p>
          <div className="flex gap-4 text-xs text-ivory/20">
            <Link to="/reserve" className="hover:text-gold transition-colors">Reservations</Link>
            <Link to="/qr" className="hover:text-gold transition-colors">QR Code</Link>
            <Link to="/contact" className="hover:text-gold transition-colors">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
