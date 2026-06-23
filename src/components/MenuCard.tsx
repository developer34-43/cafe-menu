import { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Leaf, Heart, Star, Award, Sparkles, Clock, Plus, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import type { MenuItem } from '../data/menu';

interface Props { item: MenuItem; index?: number; }

const badgeConfig: Record<string, { icon: typeof Award; color: string; label: string }> = {
  'bestseller': { icon: Award, color: 'bg-gold/20 text-gold border-gold/30', label: 'badge.bestseller' },
  'favorite': { icon: Heart, color: 'bg-red-500/20 text-red-400 border-red-500/30', label: 'badge.favorite' },
  'recommended': { icon: Star, color: 'bg-blue-500/20 text-blue-400 border-blue-500/30', label: 'badge.recommended' },
  'new': { icon: Sparkles, color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', label: 'badge.new' },
  'chef-special': { icon: Award, color: 'bg-purple-500/20 text-purple-400 border-purple-500/30', label: 'badge.chef-special' },
};

const foodGradients = [
  'from-amber-900/40 to-orange-900/40',
  'from-emerald-900/40 to-teal-900/40',
  'from-rose-900/40 to-pink-900/40',
  'from-violet-900/40 to-indigo-900/40',
  'from-yellow-900/40 to-amber-900/40',
];

const foodEmojis: Record<string, string> = {
  'starters': '\u{1F362}', 'soups': '\u{1F35C}', 'salads': '\u{1F957}', 'main-course': '\u{1F37D}\uFE0F', 'indian': '\u{1F35B}',
  'continental': '\u{1F958}', 'asian': '\u{1F962}', 'pizzas-pastas': '\u{1F355}', 'burgers-sandwiches': '\u{1F354}',
  'beverages': '\u{1F964}', 'coffee-bar': '\u2615', 'tea-collection': '\u{1F375}', 'cocktails': '\u{1F378}',
  'mocktails': '\u{1F379}', 'desserts': '\u{1F370}', 'kids-menu': '\u{1F9D2}', 'healthy-menu': '\u{1F49A}',
  'chef-signature': '\u{1F468}\u200D\u{1F373}', 'combos': '\u{1F381}',
};

export default function MenuCard({ item, index = 0 }: Props) {
  const { t } = useLanguage();
  const { addItem, items } = useCart();
  const { theme } = useTheme();
  const [isFav, setIsFav] = useState(false);
  const inCart = items.find(c => c.item.id === item.id);
  const isLight = theme === 'light';
  const gradientClass = foodGradients[Math.abs(item.id.charCodeAt(item.id.length - 1)) % foodGradients.length];
  const emoji = foodEmojis[item.category] || '\u{1F37D}\uFE0F';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className={`group glass-card rounded-2xl overflow-hidden hover:border-gold/30 transition-all duration-300 hover:shadow-lg hover:shadow-gold/5 ${isLight ? 'shadow-md' : ''}`}
    >
      <div className="flex flex-col sm:flex-row">
        <div className={`sm:w-36 h-32 sm:h-auto flex-shrink-0 bg-gradient-to-br ${gradientClass} flex items-center justify-center relative`}>
          <span className="text-5xl opacity-80">{emoji}</span>
          <button onClick={() => setIsFav(!isFav)} className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center transition-all">
            <Heart size={14} className={isFav ? 'text-red-500 fill-red-500' : 'text-white/60'} />
          </button>
          {item.prepTime && (
            <div className="absolute bottom-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/40 backdrop-blur-sm">
              <Clock size={10} className="text-white/70" />
              <span className="text-[9px] text-white/80">{item.prepTime} min</span>
            </div>
          )}
        </div>

        <div className="flex-1 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <div className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center flex-shrink-0 ${item.isVeg ? 'border-green-500' : 'border-red-500'}`}>
                  <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                </div>
                {item.isJain && <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">JAIN</span>}
                {item.isVegan && (
                  <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[8px] font-bold bg-green-500/20 text-green-400 border border-green-500/30">
                    <Leaf size={7} /> VEGAN
                  </span>
                )}
              </div>
              <h3 className={`font-display text-base sm:text-lg ${isLight ? 'text-gray-900' : 'text-ivory'} group-hover:text-gold transition-colors`}>{item.name}</h3>
            </div>
            <span className="text-lg sm:text-xl font-display text-gold flex-shrink-0">₹{item.price}</span>
          </div>

          <p className={`text-xs sm:text-sm mt-1 line-clamp-2 ${isLight ? 'text-gray-500' : 'text-ivory/50'}`}>{item.description}</p>

          {item.badges && item.badges.length > 0 && (
            <div className="flex gap-1.5 mt-2 flex-wrap">
              {item.badges.map(badge => {
                const config = badgeConfig[badge];
                if (!config) return null;
                const Icon = config.icon;
                return (
                  <span key={badge} className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-medium border ${config.color}`}>
                    <Icon size={8} />{t(config.label)}
                  </span>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-3 mt-3 flex-wrap">
            {item.spiceLevel && item.spiceLevel > 0 && (
              <div className="flex items-center gap-0.5">
                {[...Array(3)].map((_, i) => (
                  <Flame key={i} size={11} className={i < (item.spiceLevel || 0) ? 'text-red-500 fill-red-500' : isLight ? 'text-gray-300' : 'text-ivory/20'} />
                ))}
              </div>
            )}
            {item.calories && <span className={`text-[10px] ${isLight ? 'text-gray-400' : 'text-ivory/40'}`}>{item.calories} cal</span>}
          </div>

          <div className="mt-3">
            {inCart ? (
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold/20 text-gold text-xs font-medium">
                  <Check size={12} /> In Cart ({inCart.qty})
                </span>
                <button onClick={() => addItem(item)} className="px-3 py-1.5 rounded-full text-xs font-medium border border-gold/30 text-gold hover:bg-gold hover:text-matte-black transition-all">Add More</button>
              </div>
            ) : (
              <button onClick={() => addItem(item)} className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-gold/30 text-gold hover:bg-gold hover:text-matte-black transition-all duration-300">
                <Plus size={12} />{t('item.add')}
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
