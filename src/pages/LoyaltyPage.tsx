import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Crown, Star, Gift, Trophy } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const fadeUp: Variants = { hidden: { opacity: 0, y: 30 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }) };

const tiers = [
  { icon: Star, name: 'Silver', color: 'from-gray-400 to-gray-500', visits: '1-5 visits', perks: ['5% off every order', 'Birthday dessert', 'Priority seating'] },
  { icon: Crown, name: 'Gold', color: 'from-yellow-500 to-amber-600', visits: '6-15 visits', perks: ['10% off every order', 'Free appetizer monthly', 'Exclusive menu access', 'Complimentary cocktail'] },
  { icon: Trophy, name: 'Platinum', color: 'from-purple-400 to-violet-600', visits: '16+ visits', perks: ['15% off every order', 'Free 3-course meal quarterly', 'VIP lounge access', 'Personal chef interaction', 'First access to events'] },
];

export default function LoyaltyPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const tc = isLight ? 'text-gray-800' : 'text-ivory';
  const sc = isLight ? 'text-gray-500' : 'text-ivory/50';

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-center mb-12">
          <h1 className={`font-display text-3xl sm:text-5xl ${tc} mb-3`}>Loyalty Program</h1>
          <p className={`font-elegant italic text-lg ${sc}`}>Rewards that match your taste</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => (
            <motion.div key={tier.name} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i + 1} variants={fadeUp}
              className="glass-card rounded-2xl p-6 group hover:border-gold/30 transition-all text-center">
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${tier.color} flex items-center justify-center mx-auto mb-4`}>
                <tier.icon size={28} className="text-white" />
              </div>
              <h3 className={`font-display text-2xl ${tc} mb-1`}>{tier.name}</h3>
              <p className="text-xs text-gold mb-4">{tier.visits}</p>
              <ul className="space-y-2 text-left">
                {tier.perks.map(perk => (
                  <li key={perk} className={`flex items-start gap-2 text-xs ${sc}`}>
                    <Gift size={10} className="text-gold mt-0.5 flex-shrink-0" />
                    {perk}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={4} variants={fadeUp} className="glass-card rounded-2xl p-8 mt-10 text-center">
          <h3 className={`font-display text-xl ${tc} mb-3`}>How It Works</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
            {[
              { step: '1', title: 'Dine & Earn', desc: 'Earn 1 point for every Rs.100 spent' },
              { step: '2', title: 'Climb Tiers', desc: 'Unlock Silver, Gold, and Platinum benefits' },
              { step: '3', title: 'Enjoy Rewards', desc: 'Redeem points for exclusive experiences' },
            ].map(item => (
              <div key={item.step}>
                <div className="w-10 h-10 rounded-full gold-gradient-bg flex items-center justify-center mx-auto mb-3 text-matte-black font-display font-bold">{item.step}</div>
                <h4 className={`font-display text-sm ${tc} mb-1`}>{item.title}</h4>
                <p className={`text-xs ${sc}`}>{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
