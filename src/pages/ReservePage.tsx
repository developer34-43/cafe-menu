import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, Users, Phone, Mail, User, CheckCircle2 } from 'lucide-react';

export default function ReservePage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="min-h-screen pt-24 sm:pt-28 pb-16 px-4 flex items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center glass-card rounded-3xl p-10 max-w-md">
          <div className="w-16 h-16 rounded-full gold-gradient-bg flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={32} className="text-matte-black" />
          </div>
          <h2 className="font-display text-2xl text-ivory mb-3">Reservation Confirmed</h2>
          <p className="text-ivory/50 text-sm mb-6">We look forward to welcoming you. A confirmation has been sent to your contact.</p>
          <button onClick={() => setSubmitted(false)} className="px-6 py-3 rounded-full gold-gradient-bg text-matte-black font-semibold text-sm">
            Make Another Reservation
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="font-display text-3xl sm:text-4xl text-ivory mb-2">Reserve a Table</h1>
          <p className="text-ivory/40 font-elegant italic text-lg">An unforgettable experience awaits</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={e => { e.preventDefault(); setSubmitted(true); }}
          className="glass-card rounded-3xl p-6 sm:p-10 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gold/60 tracking-wider uppercase mb-2 block">Name</label>
              <div className="relative">
                <User size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/30" />
                <input required className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-card border border-dark-border text-ivory text-sm focus:outline-none focus:border-gold/30 transition-colors" placeholder="Your name" />
              </div>
            </div>
            <div>
              <label className="text-xs text-gold/60 tracking-wider uppercase mb-2 block">Phone</label>
              <div className="relative">
                <Phone size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/30" />
                <input required type="tel" className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-card border border-dark-border text-ivory text-sm focus:outline-none focus:border-gold/30 transition-colors" placeholder="+91 98765 43210" />
              </div>
            </div>
          </div>

          <div>
            <label className="text-xs text-gold/60 tracking-wider uppercase mb-2 block">Email</label>
            <div className="relative">
              <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/30" />
              <input required type="email" className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-card border border-dark-border text-ivory text-sm focus:outline-none focus:border-gold/30 transition-colors" placeholder="your@email.com" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-gold/60 tracking-wider uppercase mb-2 block">Date</label>
              <div className="relative">
                <CalendarDays size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/30" />
                <input required type="date" className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-card border border-dark-border text-ivory text-sm focus:outline-none focus:border-gold/30 transition-colors" />
              </div>
            </div>
            <div>
              <label className="text-xs text-gold/60 tracking-wider uppercase mb-2 block">Time</label>
              <div className="relative">
                <Clock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/30" />
                <select required className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-card border border-dark-border text-ivory text-sm focus:outline-none focus:border-gold/30 transition-colors appearance-none">
                  <option value="">Select</option>
                  {['11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs text-gold/60 tracking-wider uppercase mb-2 block">Guests</label>
              <div className="relative">
                <Users size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/30" />
                <select required className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-card border border-dark-border text-ivory text-sm focus:outline-none focus:border-gold/30 transition-colors appearance-none">
                  <option value="">Select</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map(n => (
                    <option key={n} value={n}>{n} {typeof n === 'number' && n === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="text-xs text-gold/60 tracking-wider uppercase mb-2 block">Special Requests</label>
            <textarea rows={3} className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-ivory text-sm focus:outline-none focus:border-gold/30 transition-colors resize-none" placeholder="Any dietary requirements, celebrations, or preferences..." />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl gold-gradient-bg text-matte-black font-semibold tracking-wide hover:shadow-xl hover:shadow-gold/20 transition-all hover:scale-[1.02] text-sm"
          >
            Confirm Reservation
          </button>
        </motion.form>
      </div>
    </div>
  );
}
