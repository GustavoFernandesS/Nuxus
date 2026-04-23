import React, { createContext, useContext, useEffect, useState } from 'react';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  category?: string;
  tag?: string;
  size?: string;
  uid?: string; // unique line identifier (product + size)
}

interface CartContextValue {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity' | 'uid'>, quantity?: number) => void;
  removeItem: (uid: string) => void;
  updateQuantity: (uid: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem('nexus_cart');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('nexus_cart', JSON.stringify(items));
    } catch (e) {
      // ignore
    }
  }, [items]);

  const addItem = (item: Omit<CartItem, 'quantity' | 'uid'>, quantity = 1) => {
    const size = (item as any).size as string | undefined;
    const uid = `${item.id}-${size ?? 'default'}`;
    setItems((prev) => {
      const existing = prev.find((p) => p.uid === uid);
      if (existing) {
        return prev.map((p) => (p.uid === uid ? { ...p, quantity: p.quantity + quantity } : p));
      }
      return [...prev, { ...item, quantity, uid } as CartItem];
    });
  };

  const removeItem = (uid: string) => setItems((prev) => prev.filter((p) => p.uid !== uid));

  const updateQuantity = (uid: string, quantity: number) => {
    setItems((prev) => prev.map((p) => (p.uid === uid ? { ...p, quantity: Math.max(0, quantity) } : p)).filter(p => p.quantity > 0));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce((s, i) => s + i.quantity * i.price, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems, subtotal }}>
      {children}
    </CartContext.Provider>
  );
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

export default CartContext;
