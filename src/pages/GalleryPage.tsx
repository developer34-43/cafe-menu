import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const fadeUp: Variants = { hidden: { opacity: 0, y: 30 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }) };

const galleryItems = [
  { emoji: '\u{1F37D}\uFE0F', title: 'Fine Dining Hall', gradient: 'from-amber-900/50 to-orange-900/30' },
  { emoji: '\u{1F370}', title: 'Dessert Artistry', gradient: 'from-rose-900/50 to-pink-900/30' },
  { emoji: '\u{1F378}', title: 'Cocktail Lounge', gradient: 'from-violet-900/50 to-indigo-900/30' },
  { emoji: '\u{1F35B}', title: 'Indian Spice Kitchen', gradient: 'from-yellow-900/50 to-amber-900/30' },
  { emoji: '\u2615', title: 'Artisan Coffee Bar', gradient: 'from-stone-800/50 to-stone-900/30' },
  { emoji: '\u{1F355}', title: 'Wood-Fired Oven', gradient: 'from-red-900/50 to-orange-900/30' },
  { emoji: '\u{1F379}', title: 'Rooftop Terrace', gradient: 'from-sky-900/50 to-blue-900/30' },
  { emoji: '\u{1F468}\u200D\u{1F373}', title: 'Chef\'s Table', gradient: 'from-emerald-900/50 to-teal-900/30' },
  { emoji: '\u{1F3B5}', title: 'Live Music Evenings', gradient: 'from-purple-900/50 to-fuchsia-900/30' },
];

export default function GalleryPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const textColor = isLight ? 'text-gray-800' : 'text-ivory';
  const subColor = isLight ? 'text-gray-500' : 'text-ivory/50';

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-center mb-12">
          <h1 className={`font-display text-3xl sm:text-5xl ${textColor} mb-3`}>Gallery</h1>
          <p className={`font-elegant italic text-lg ${subColor}`}>Moments of culinary artistry</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <motion.div key={item.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i + 1} variants={fadeUp}
              className={`group relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br ${item.gradient} flex items-center justify-center cursor-pointer`}>
              <span className="text-6xl group-hover:scale-125 transition-transform duration-500">{item.emoji}</span>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-end">
                <p className="text-white font-display text-sm p-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0">{item.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
