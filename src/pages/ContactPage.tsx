import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const fadeUp: Variants = { hidden: { opacity: 0, y: 30 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }) };

export default function ContactPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const tc = isLight ? 'text-gray-800' : 'text-ivory';
  const sc = isLight ? 'text-gray-500' : 'text-ivory/50';

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-center mb-12">
          <h1 className={`font-display text-3xl sm:text-5xl ${tc} mb-3`}>Contact Us</h1>
          <p className={`font-elegant italic text-lg ${sc}`}>We'd love to hear from you</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp} className="space-y-5">
            {[
              { icon: MapPin, title: 'Visit Us', lines: ['42 Luxury Lane, Bandra West', 'Mumbai, Maharashtra 400050'] },
              { icon: Phone, title: 'Call Us', lines: ['+91 98765 43210', '+91 22 2634 5678'] },
              { icon: Mail, title: 'Email', lines: ['hello@maisondoree.com', 'reservations@maisondoree.com'] },
              { icon: Clock, title: 'Hours', lines: ['Mon-Fri: 11 AM - 11 PM', 'Sat-Sun: 10 AM - 12 AM'] },
            ].map(item => (
              <div key={item.title} className="glass-card rounded-xl p-5 flex gap-4 items-start">
                <div className="w-10 h-10 rounded-lg gold-gradient-bg flex items-center justify-center flex-shrink-0">
                  <item.icon size={18} className="text-matte-black" />
                </div>
                <div>
                  <h3 className={`font-display text-sm ${tc} mb-1`}>{item.title}</h3>
                  {item.lines.map(line => <p key={line} className={`text-xs ${sc}`}>{line}</p>)}
                </div>
              </div>
            ))}
          </motion.div>
          <motion.form initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2} variants={fadeUp}
            onSubmit={e => { e.preventDefault(); alert('Message sent!'); }}
            className="glass-card rounded-2xl p-6 space-y-4">
            <h3 className={`font-display text-lg ${tc}`}>Send a Message</h3>
            <input required placeholder="Your Name" className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-ivory text-sm focus:outline-none focus:border-gold/30" />
            <input required type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-ivory text-sm focus:outline-none focus:border-gold/30" />
            <textarea rows={4} placeholder="Your Message" className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-ivory text-sm focus:outline-none focus:border-gold/30 resize-none" />
            <button type="submit" className="w-full py-3 rounded-xl gold-gradient-bg text-matte-black font-semibold text-sm">Send Message</button>
          </motion.form>
        </div>
      </div>
    </div>
  );
}
