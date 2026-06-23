import { createContext, useContext, useState, type ReactNode } from 'react';
import type { MenuItem } from '../data/menu';

export interface CartItem {
  item: MenuItem;
  qty: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: MenuItem) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  total: number;
  gst: number;
  grandTotal: number;
  itemCount: number;
  tableNumber: string;
  setTableNumber: (n: string) => void;
  orderType: 'dine-in' | 'takeaway';
  setOrderType: (t: 'dine-in' | 'takeaway') => void;
  cartOpen: boolean;
  setCartOpen: (o: boolean) => void;
}

const CartContext = createContext<CartContextType>({
  items: [], addItem: () => {}, removeItem: () => {}, updateQty: () => {}, clearCart: () => {},
  total: 0, gst: 0, grandTotal: 0, itemCount: 0,
  tableNumber: '', setTableNumber: () => {}, orderType: 'dine-in', setOrderType: () => {},
  cartOpen: false, setCartOpen: () => {},
});

const GST_RATE = 0.05;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [tableNumber, setTableNumber] = useState('');
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [cartOpen, setCartOpen] = useState(false);

  const addItem = (item: MenuItem) => {
    setItems(prev => {
      const existing = prev.find(c => c.item.id === item.id);
      if (existing) return prev.map(c => c.item.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { item, qty: 1 }];
    });
  };

  const removeItem = (id: string) => setItems(prev => prev.filter(c => c.item.id !== id));
  const updateQty = (id: string, qty: number) => {
    if (qty <= 0) return removeItem(id);
    setItems(prev => prev.map(c => c.item.id === id ? { ...c, qty } : c));
  };
  const clearCart = () => setItems([]);

  const total = items.reduce((sum, c) => sum + c.item.price * c.qty, 0);
  const gst = Math.round(total * GST_RATE);
  const grandTotal = total + gst;
  const itemCount = items.reduce((sum, c) => sum + c.qty, 0);

  return (
    <CartContext.Provider value={{
      items, addItem, removeItem, updateQty, clearCart,
      total, gst, grandTotal, itemCount,
      tableNumber, setTableNumber, orderType, setOrderType,
      cartOpen, setCartOpen,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
