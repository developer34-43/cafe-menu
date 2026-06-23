import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Award, Users, Clock, MapPin, Star, Heart } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const fadeUp: Variants = { hidden: { opacity: 0, y: 30 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }) };

export default function AboutPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const textColor = isLight ? 'text-gray-800' : 'text-ivory';
  const subColor = isLight ? 'text-gray-500' : 'text-ivory/50';

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-center mb-16">
          <h1 className={`font-display text-3xl sm:text-5xl ${textColor} mb-3`}>About Us</h1>
          <p className={`font-elegant italic text-lg ${subColor}`}>A legacy of culinary excellence since 2010</p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1} variants={fadeUp} className="glass-card rounded-3xl p-8 sm:p-12 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="font-elegant text-gold/60 italic text-lg">Our Story</span>
              <h2 className={`font-display text-2xl sm:text-3xl ${textColor} mt-2 mb-4`}>Where Passion Meets Perfection</h2>
              <p className={`${subColor} text-sm leading-relaxed mb-4`}>Maison Doree was born from a vision to create an extraordinary dining destination that transcends the ordinary. Our journey began with a simple belief: that every meal should be an experience worth remembering.</p>
              <p className={`${subColor} text-sm leading-relaxed`}>Today, we are proud to be one of the most celebrated fine dining establishments, known for our innovative cuisine, impeccable service, and luxurious ambiance.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Award, label: 'Michelin Recognized', value: '2024' },
                { icon: Users, label: 'Happy Guests', value: '50K+' },
                { icon: Clock, label: 'Years of Excellence', value: '16' },
                { icon: Star, label: 'Average Rating', value: '4.9' },
              ].map((stat, i) => (
                <motion.div key={stat.label} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i + 2} variants={fadeUp} className="glass-card rounded-xl p-4 text-center">
                  <stat.icon size={24} className="text-gold mx-auto mb-2" />
                  <p className={`font-display text-2xl ${textColor}`}>{stat.value}</p>
                  <p className={`text-[10px] ${subColor} uppercase tracking-wider`}>{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: Heart, title: 'Our Philosophy', desc: 'Every dish tells a story. We source the finest ingredients and craft each plate with artistic precision.' },
            { icon: MapPin, title: 'Our Location', desc: 'Located in the heart of the city, our restaurant offers an intimate setting perfect for any occasion.' },
            { icon: Users, title: 'Our Team', desc: 'Our world-class chefs and dedicated staff bring decades of international culinary expertise.' },
          ].map((item, i) => (
            <motion.div key={item.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp} className="glass-card rounded-2xl p-6 text-center">
              <item.icon size={28} className="text-gold mx-auto mb-3" />
              <h3 className={`font-display text-lg ${textColor} mb-2`}>{item.title}</h3>
              <p className={`text-xs ${subColor}`}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
