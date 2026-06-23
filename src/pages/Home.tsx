import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChefHat, CalendarDays, ShoppingBag, ArrowRight, Star, Sparkles, Flame, UtensilsCrossed } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { menuCategories, signatureDishes } from '../data/menu';

import type { Variants } from 'framer-motion';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }),
};

export default function Home() {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const { setCartOpen } = useCart();
  const isLight = theme === 'light';

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
        {/* Background pattern */}
        <div className={`absolute inset-0 ${isLight ? 'bg-gradient-to-b from-[#faf9f6] via-[#f5efe0] to-[#faf9f6]' : 'bg-gradient-to-b from-[#0f0f0f] via-[#1a1208] to-[#0f0f0f]'}`} />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23c9a96e\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />

        {/* Decorative circles */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-gold/3 blur-3xl" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 text-gold/80 text-xs tracking-wider uppercase mb-8">
              <Sparkles size={12} />
              <span>Premium Dining Experience</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-ivory mb-4 tracking-tight"
          >
            {t('home.welcome')}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl shimmer-text mb-6"
          >
            MAISON DORÉE
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-elegant text-lg sm:text-xl md:text-2xl text-ivory/50 italic mb-10 max-w-2xl mx-auto"
          >
            Where culinary artistry meets timeless elegance. Discover a world of exquisite flavors crafted by master chefs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to="/menu" className="group flex items-center gap-3 px-8 py-4 rounded-full gold-gradient-bg text-matte-black font-semibold tracking-wide hover:shadow-xl hover:shadow-gold/20 transition-all hover:scale-105">
              <ShoppingBag size={18} />
              {t('home.order')}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button onClick={() => setCartOpen(true)} className="group flex items-center gap-3 px-8 py-4 rounded-full bg-emerald-600 text-white font-semibold tracking-wide hover:shadow-xl hover:shadow-emerald-500/20 transition-all hover:scale-105">
              <UtensilsCrossed size={18} />
              Order Now
            </button>
            <Link to="/reserve" className="flex items-center gap-3 px-8 py-4 rounded-full border border-gold/30 text-gold hover:bg-gold/10 transition-all hover:scale-105">
              <CalendarDays size={18} />
              {t('home.reserve')}
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-5 h-8 rounded-full border border-gold/30 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-gold/60" />
          </div>
        </motion.div>
      </section>

      {/* Our Story */}
      <section className="py-20 sm:py-28 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
          >
            <span className="font-elegant text-gold/60 text-lg italic tracking-wider">{t('home.story')}</span>
            <div className="w-16 h-px bg-gold/30 mx-auto mt-3 mb-8" />
          </motion.div>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            variants={fadeUp}
            className="font-elegant text-xl sm:text-2xl md:text-3xl text-ivory/70 leading-relaxed italic"
          >
            {t('home.storyText')}
          </motion.p>
        </div>
      </section>

      {/* Signature Dishes */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <ChefHat size={20} className="text-gold" />
              <span className="text-gold/80 text-sm tracking-wider uppercase">{t('home.signature')}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-ivory">{t('home.chef')}</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {signatureDishes.map((dish, i) => (
              <motion.div
                key={dish.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i + 1}
                variants={fadeUp}
                className="glass-card rounded-2xl p-6 group hover:border-gold/30 transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-3">
                  {dish.badges?.includes('chef-special') && (
                    <span className="flex items-center gap-1 text-[10px] text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded-full">
                      <Star size={8} /> Chef's Special
                    </span>
                  )}
                  {dish.badges?.includes('bestseller') && (
                    <span className="flex items-center gap-1 text-[10px] text-gold bg-gold/10 border border-gold/20 px-2 py-0.5 rounded-full">
                      <Flame size={8} /> Bestseller
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg text-ivory group-hover:text-gold transition-colors mb-2">{dish.name}</h3>
                <p className="text-xs text-ivory/40 mb-4 line-clamp-2">{dish.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-display text-gold">₹{dish.price}</span>
                  {dish.calories && <span className="text-[10px] text-ivory/30">{dish.calories} cal</span>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Categories Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl sm:text-4xl text-ivory mb-2">{t('nav.menu')}</h2>
            <p className="text-ivory/40 font-elegant italic text-lg">Explore our curated collection</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {menuCategories.map((cat, i) => (
              <motion.div key={cat.id} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.3} variants={fadeUp}>
                <Link
                  to={`/menu/${cat.id}`}
                  className="group glass-card rounded-2xl p-4 sm:p-6 text-center hover:border-gold/30 hover:shadow-lg hover:shadow-gold/5 transition-all duration-300 block"
                >
                  <div className="text-3xl sm:text-4xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</div>
                  <h3 className="font-display text-sm sm:text-base text-ivory group-hover:text-gold transition-colors">{cat.name}</h3>
                  <p className="text-[10px] sm:text-xs text-ivory/30 mt-1 hidden sm:block">{cat.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <span className="text-gold/80 text-sm tracking-wider uppercase">{t('home.offers')}</span>
            <h2 className="font-display text-3xl sm:text-4xl text-ivory mt-2">Exclusive Experiences</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Royal Family Feast', desc: 'Complete dining experience for the whole family with complimentary desserts', price: '₹3,800', tag: 'Save 20%', icon: '👨‍👩‍👧‍👦' },
              { title: 'Couple Dinner Special', desc: 'Romantic 5-course dinner for two with welcome champagne', price: '₹2,400', tag: 'Most Popular', icon: '💑' },
              { title: 'Executive Lunch', desc: 'Quick premium lunch combo — soup, salad, main & beverage', price: '₹880', tag: 'Weekdays Only', icon: '💼' },
              { title: 'Weekend Brunch', desc: 'Unlimited brunch with live stations, cocktails & live music', price: '₹1,800', tag: 'Sat & Sun', icon: '🥂' },
            ].map((offer, i) => (
              <motion.div
                key={offer.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i + 1}
                variants={fadeUp}
                className="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden group hover:border-gold/30 transition-all"
              >
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-medium bg-gold/20 text-gold border border-gold/30">
                  {offer.tag}
                </div>
                <div className="text-4xl mb-4">{offer.icon}</div>
                <h3 className="font-display text-xl text-ivory group-hover:text-gold transition-colors mb-2">{offer.title}</h3>
                <p className="text-sm text-ivory/40 mb-4">{offer.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-display text-gold">{offer.price}</span>
                  <button className="px-4 py-2 rounded-full text-xs font-medium border border-gold/30 text-gold hover:bg-gold hover:text-matte-black transition-all">
                    {t('item.add')}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
