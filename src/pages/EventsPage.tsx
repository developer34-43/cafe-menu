import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Calendar, Music, Wine, Users } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const fadeUp: Variants = { hidden: { opacity: 0, y: 30 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }) };

const events = [
  { icon: Music, title: 'Live Jazz Night', date: 'Every Friday', time: '8 PM - 12 AM', desc: 'Enjoy soulful jazz performances while savoring our special 5-course dinner menu.' },
  { icon: Wine, title: 'Wine Tasting Evening', date: 'First Saturday Monthly', time: '6 PM - 9 PM', desc: 'Curated wine selection from premier vineyards paired with artisan cheese platters.' },
  { icon: Users, title: 'Private Dining', date: 'By Reservation', time: 'Flexible', desc: 'Exclusive private dining rooms for intimate celebrations and corporate gatherings.' },
  { icon: Calendar, title: 'Seasonal Food Festival', date: 'Quarterly', time: 'Full Day', desc: 'Celebrating seasonal ingredients with special menus, cooking demos, and chef interactions.' },
];

export default function EventsPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const tc = isLight ? 'text-gray-800' : 'text-ivory';
  const sc = isLight ? 'text-gray-500' : 'text-ivory/50';

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-center mb-12">
          <h1 className={`font-display text-3xl sm:text-5xl ${tc} mb-3`}>Events</h1>
          <p className={`font-elegant italic text-lg ${sc}`}>Curated experiences beyond dining</p>
        </motion.div>
        <div className="space-y-5">
          {events.map((ev, i) => (
            <motion.div key={ev.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i + 1} variants={fadeUp}
              className="glass-card rounded-2xl p-6 sm:p-8 group hover:border-gold/30 transition-all">
              <div className="flex flex-col sm:flex-row gap-5 items-start">
                <div className="w-14 h-14 rounded-xl gold-gradient-bg flex items-center justify-center flex-shrink-0">
                  <ev.icon size={24} className="text-matte-black" />
                </div>
                <div className="flex-1">
                  <h3 className={`font-display text-xl ${tc} mb-1`}>{ev.title}</h3>
                  <div className="flex gap-3 mb-3 flex-wrap">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold/20 text-gold border border-gold/30">{ev.date}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold/20 text-gold border border-gold/30">{ev.time}</span>
                  </div>
                  <p className={`text-sm ${sc}`}>{ev.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
