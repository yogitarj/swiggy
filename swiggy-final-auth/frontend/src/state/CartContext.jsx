import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const v = localStorage.getItem('cart');
      return v ? JSON.parse(v) : [];
    } catch(e){ return []; }
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const add = (menuItem) => {
    setItems(prev => {
      const found = prev.find(p => p.id === menuItem.id);
      if (found) {
        return prev.map(p => p.id === menuItem.id ? {...p, qty: p.qty+1} : p);
      }
      return [...prev, {...menuItem, qty:1}];
    });
  };

  const remove = (id) => setItems(prev => prev.filter(p => p.id !== id));
  const clear = () => setItems([]);

  const total = items.reduce((s,i) => s + (i.price * (i.qty||1)), 0);

  return <CartContext.Provider value={{items, add, remove, clear, total}}>{children}</CartContext.Provider>
}

export function useCart(){ return useContext(CartContext); }
