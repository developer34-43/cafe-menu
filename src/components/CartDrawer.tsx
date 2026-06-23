import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingCart, MessageCircle, CreditCard, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const {
    items, updateQty, removeItem, clearCart,
    total, gst, grandTotal, itemCount,
    tableNumber, setTableNumber, orderType, setOrderType,
    cartOpen, setCartOpen,
  } = useCart();

  const sendWhatsAppOrder = () => {
    let msg = `🍽️ *New Order - Maison Dorée*\n\n`;
    msg += `📋 *Order Type:* ${orderType === 'dine-in' ? 'Dine-In' : 'Takeaway'}\n`;
    if (orderType === 'dine-in' && tableNumber) msg += `🪑 *Table:* ${tableNumber}\n`;
    msg += `\n*Items:*\n`;
    items.forEach(c => {
      msg += `• ${c.item.name} x${c.qty} — ₹${c.item.price * c.qty}\n`;
    });
    msg += `\n*Subtotal:* ₹${total}`;
    msg += `\n*GST (5%):* ₹${gst}`;
    msg += `\n*Total:* ₹${grandTotal}`;
    const url = `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#141414] border-l border-gold/10 z-[70] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-gold/10">
              <div className="flex items-center gap-3">
                <ShoppingCart size={20} className="text-gold" />
                <h2 className="font-display text-lg text-ivory">Your Order</h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-gold/20 text-gold">{itemCount} items</span>
              </div>
              <button onClick={() => setCartOpen(false)} className="p-2 rounded-full border border-gold/20 text-ivory/60 hover:text-ivory">
                <X size={16} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 && (
                <div className="text-center py-16">
                  <ShoppingCart size={48} className="text-ivory/10 mx-auto mb-4" />
                  <p className="text-ivory/40 font-elegant italic text-lg">Your cart is empty</p>
                  <p className="text-ivory/20 text-xs mt-2">Add items from the menu to get started</p>
                </div>
              )}
              {items.map(c => (
                <motion.div
                  key={c.item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  className="glass-card rounded-xl p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-sm text-ivory truncate">{c.item.name}</h3>
                      <p className="text-xs text-gold mt-0.5">₹{c.item.price} each</p>
                    </div>
                    <button onClick={() => removeItem(c.item.id)} className="p-1 text-ivory/30 hover:text-red-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(c.item.id, c.qty - 1)} className="w-7 h-7 rounded-full border border-gold/20 flex items-center justify-center text-gold hover:bg-gold/10">
                        <Minus size={12} />
                      </button>
                      <span className="text-sm text-ivory w-6 text-center font-medium">{c.qty}</span>
                      <button onClick={() => updateQty(c.item.id, c.qty + 1)} className="w-7 h-7 rounded-full border border-gold/20 flex items-center justify-center text-gold hover:bg-gold/10">
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="text-sm font-display text-gold">₹{c.item.price * c.qty}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer / Checkout */}
            {items.length > 0 && (
              <div className="border-t border-gold/10 p-5 space-y-4">
                {/* Order type */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setOrderType('dine-in')}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-medium border flex items-center justify-center gap-2 transition-all ${
                      orderType === 'dine-in' ? 'bg-gold text-matte-black border-gold' : 'border-gold/20 text-ivory/60'
                    }`}
                  >
                    <MapPin size={14} /> Dine-In
                  </button>
                  <button
                    onClick={() => setOrderType('takeaway')}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-medium border flex items-center justify-center gap-2 transition-all ${
                      orderType === 'takeaway' ? 'bg-gold text-matte-black border-gold' : 'border-gold/20 text-ivory/60'
                    }`}
                  >
                    <ShoppingCart size={14} /> Takeaway
                  </button>
                </div>

                {/* Table number */}
                {orderType === 'dine-in' && (
                  <div>
                    <label className="text-[10px] text-gold/60 uppercase tracking-wider mb-1.5 block">Table Number</label>
                    <input
                      type="text"
                      value={tableNumber}
                      onChange={e => setTableNumber(e.target.value)}
                      placeholder="Enter your table number"
                      className="w-full px-4 py-2.5 rounded-xl bg-dark-card border border-dark-border text-ivory text-sm focus:outline-none focus:border-gold/30 transition-colors"
                    />
                  </div>
                )}

                {/* Totals */}
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-ivory/50">
                    <span>Subtotal</span>
                    <span>₹{total}</span>
                  </div>
                  <div className="flex justify-between text-ivory/50">
                    <span>GST (5%)</span>
                    <span>₹{gst}</span>
                  </div>
                  <div className="flex justify-between text-ivory font-display text-lg pt-2 border-t border-gold/10">
                    <span>Total</span>
                    <span className="text-gold">₹{grandTotal}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <button className="w-full py-3.5 rounded-xl gold-gradient-bg text-matte-black font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-gold/20 transition-all">
                    <CreditCard size={16} />
                    Pay Online — ₹{grandTotal}
                  </button>
                  <button
                    onClick={sendWhatsAppOrder}
                    className="w-full py-3 rounded-xl border border-green-500/30 text-green-400 font-medium text-sm flex items-center justify-center gap-2 hover:bg-green-500/10 transition-all"
                  >
                    <MessageCircle size={16} />
                    Order via WhatsApp
                  </button>
                  <button onClick={clearCart} className="w-full py-2 text-xs text-ivory/30 hover:text-ivory/50 transition-colors">
                    Clear Cart
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
