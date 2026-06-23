import { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'framer-motion';
import { Download, Link2, Palette, CheckCircle2 } from 'lucide-react';

export default function QRPage() {
  const [menuUrl, setMenuUrl] = useState('http://localhost:5173/');
  const [size, setSize] = useState(300);
  const qrRef = useRef<HTMLDivElement>(null);

  const downloadSVG = () => {
    const svg = qrRef.current?.querySelector('svg');
    if (!svg) return;
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      canvas.width = size * 2;
      canvas.height = size * 2;
      ctx?.drawImage(img, 0, 0, size * 2, size * 2);
      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'maison-doree-qr-code.png';
      link.href = pngUrl;
      link.click();
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h1 className="font-display text-3xl sm:text-4xl text-ivory mb-2">Premium QR Code</h1>
          <p className="text-ivory/40 font-elegant italic text-lg">Your digital menu gateway</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* QR Code Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Outer decorative frame */}
              <div className="absolute -inset-4 rounded-3xl border border-gold/20" />
              <div className="absolute -inset-8 rounded-[2rem] border border-gold/10" />

              {/* QR Card */}
              <div className="relative bg-[#1c1c1c] rounded-2xl p-8 shadow-2xl shadow-black/50 border border-gold/15" ref={qrRef}>
                {/* Header */}
                <div className="text-center mb-6">
                  <div className="w-12 h-12 rounded-full gold-gradient-bg flex items-center justify-center text-matte-black font-display font-bold text-2xl mx-auto mb-3">
                    M
                  </div>
                  <h2 className="font-display text-gold text-lg tracking-wider">MAISON DORÉE</h2>
                  <p className="text-[8px] tracking-[0.35em] text-gold/40 uppercase mt-0.5">Fine Dining & Lounge</p>
                </div>

                {/* QR Code */}
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-white rounded-xl relative">
                    <QRCodeSVG
                      value={menuUrl}
                      size={size}
                      level="H"
                      fgColor="#1a1a1a"
                      bgColor="#ffffff"
                      imageSettings={{
                        src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23c9a96e'/%3E%3Ctext x='50' y='62' text-anchor='middle' font-size='52' font-weight='bold' fill='%231a1a1a' font-family='serif'%3EM%3C/text%3E%3C/svg%3E",
                        height: 40,
                        width: 40,
                        excavate: true,
                      }}
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="text-center">
                  <p className="font-elegant text-gold/60 italic text-sm">Scan for Digital Menu</p>
                  <div className="flex items-center justify-center gap-1.5 mt-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
                    <p className="text-[9px] text-ivory/20 tracking-widest uppercase">Contactless • Dynamic • Premium</p>
                    <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
                  </div>
                </div>

                {/* Decorative corner accents */}
                <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-gold/30 rounded-tl-md" />
                <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-gold/30 rounded-tr-md" />
                <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-gold/30 rounded-bl-md" />
                <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-gold/30 rounded-br-md" />
              </div>
            </div>
          </motion.div>

          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {/* URL Input */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Link2 size={16} className="text-gold" />
                <h3 className="font-display text-gold/80 text-sm tracking-wider uppercase">Menu URL</h3>
              </div>
              <input
                type="text"
                value={menuUrl}
                onChange={e => setMenuUrl(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-ivory text-sm focus:outline-none focus:border-gold/30 transition-colors"
                placeholder="https://your-restaurant.com/menu"
              />
              <div className="flex items-center gap-1.5 mt-2">
                <CheckCircle2 size={12} className="text-emerald-400" />
                <p className="text-[10px] text-emerald-400/80">Dynamic QR — update menu without changing code</p>
              </div>
            </div>

            {/* Size */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Palette size={16} className="text-gold" />
                <h3 className="font-display text-gold/80 text-sm tracking-wider uppercase">Size</h3>
              </div>
              <div className="flex gap-3">
                {[200, 300, 400, 500].map(s => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`px-4 py-2 rounded-lg text-xs font-medium border transition-all ${
                      size === s ? 'bg-gold text-matte-black border-gold' : 'border-dark-border text-ivory/50 hover:border-gold/30'
                    }`}
                  >
                    {s}px
                  </button>
                ))}
              </div>
            </div>

            {/* Features list */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display text-gold/80 text-sm tracking-wider uppercase mb-4">Features</h3>
              <ul className="space-y-2">
                {[
                  'High-contrast for maximum scan accuracy',
                  'Center logo with premium branding',
                  'Error correction level H (30%)',
                  'Optimized for mobile devices',
                  'Print-ready resolution available',
                  'Dynamic QR for future menu updates',
                ].map(feat => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-ivory/50">
                    <CheckCircle2 size={12} className="text-gold/60 mt-0.5 flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Download */}
            <button
              onClick={downloadSVG}
              className="w-full flex items-center justify-center gap-3 px-8 py-4 rounded-xl gold-gradient-bg text-matte-black font-semibold tracking-wide hover:shadow-xl hover:shadow-gold/20 transition-all hover:scale-[1.02]"
            >
              <Download size={18} />
              Download QR Code (PNG)
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
