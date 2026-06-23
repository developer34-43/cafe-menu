import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Tag, Percent, Gift, Clock } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const fadeUp: Variants = { hidden: { opacity: 0, y: 30 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }) };

const offers = [
  { icon: Percent, title: 'Happy Hours', desc: '50% off on all beverages from 3PM to 6PM, Monday to Friday', tag: 'Weekdays', code: 'HAPPY50', validity: 'Mon-Fri, 3-6 PM' },
  { icon: Gift, title: 'Birthday Special', desc: 'Complimentary dessert platter + 20% off total bill on your birthday', tag: 'Personal', code: 'BIRTHDAY20', validity: 'Valid on birthday with ID' },
  { icon: Tag, title: 'First Order', desc: '15% off on your first online order through our digital menu', tag: 'New Guests', code: 'WELCOME15', validity: 'One-time use' },
  { icon: Clock, title: 'Weekend Brunch', desc: 'All-you-can-eat brunch buffet with live music, unlimited beverages', tag: 'Weekends', code: 'BRUNCH2024', validity: 'Sat & Sun, 10 AM - 2 PM' },
  { icon: Gift, title: 'Loyalty Reward', desc: 'Every 10th visit earns a complimentary 3-course meal for two', tag: 'Members', code: 'LOYALTY10', validity: 'Loyalty members only' },
  { icon: Percent, title: 'Corporate Events', desc: 'Special group packages for corporate dinners and team events', tag: 'Groups', code: 'CORP2024', validity: 'Min 10 guests' },
];

export default function OffersPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const textColor = isLight ? 'text-gray-800' : 'text-ivory';
  const subColor = isLight ? 'text-gray-500' : 'text-ivory/50';

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-center mb-12">
          <h1 className={`font-display text-3xl sm:text-5xl ${textColor} mb-3`}>Offers & Discounts</h1>
          <p className={`font-elegant italic text-lg ${subColor}`}>Exclusive deals crafted for you</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {offers.map((offer, i) => (
            <motion.div key={offer.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i + 1} variants={fadeUp}
              className="glass-card rounded-2xl p-6 group hover:border-gold/30 transition-all relative overflow-hidden">
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-medium bg-gold/20 text-gold border border-gold/30">{offer.tag}</div>
              <offer.icon size={28} className="text-gold mb-3" />
              <h3 className={`font-display text-lg ${textColor} mb-2`}>{offer.title}</h3>
              <p className={`text-sm ${subColor} mb-4`}>{offer.desc}</p>
              <div className="flex items-center justify-between">
                <code className="px-3 py-1.5 rounded-lg bg-gold/10 border border-gold/20 text-gold text-xs font-mono tracking-wider">{offer.code}</code>
                <span className={`text-[10px] ${subColor}`}>{offer.validity}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
