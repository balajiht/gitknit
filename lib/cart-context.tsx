'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type CartItem = {
  id: string;
  name: string;
  colorway: string;
  size: string;
  price: number;
  qty: number;
};

type CartContextType = {
  items: CartItem[];
  isOpen: boolean;
  toast: string | null;
  addItem: (item: Omit<CartItem, 'qty'>) => void;
  removeItem: (id: string, colorway: string, size: string) => void;
  updateQty: (id: string, colorway: string, size: string, qty: number) => void;
  openCart: () => void;
  closeCart: () => void;
  subtotal: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const addItem = useCallback((item: Omit<CartItem, 'qty'>) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.id === item.id && i.colorway === item.colorway && i.size === item.size
      );
      if (existing) {
        return prev.map((i) =>
          i === existing ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setToast(`${item.name} added to bag`);
    setIsOpen(true);
    window.clearTimeout((window as any).__gitknitToastTimer);
    (window as any).__gitknitToastTimer = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const removeItem = useCallback((id: string, colorway: string, size: string) => {
    setItems((prev) => prev.filter((i) => !(i.id === id && i.colorway === colorway && i.size === size)));
  }, []);

  const updateQty = useCallback((id: string, colorway: string, size: string, qty: number) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id && i.colorway === colorway && i.size === size ? { ...i, qty: Math.max(1, qty) } : i
      )
    );
  }, []);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        toast,
        addItem,
        removeItem,
        updateQty,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
