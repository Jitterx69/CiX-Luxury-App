import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface CartItem {
  id: string;
  name: string;
  brand: string;
  price: string;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

export interface WishlistItem {
  id: string;
  name: string;
  brand: string;
  price: string;
  image: string;
}

interface AppContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  clearCart: () => void;
  removeFromCart: (id: string, size: string, color: string) => void;
  wishlist: WishlistItem[];
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  clearWishlist: () => void; // Added
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within an AppProvider');
  return context;
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);

  const addToCart = (item: CartItem) => {
    setCart((prev) => [...prev, item]);
  };

  const clearCart = () => {
    setCart([]);
  };

  const removeFromCart = (id: string, size: string, color: string) => {
    setCart((prev) => prev.filter(item => !(item.id === id && item.size === size && item.color === color)));
  };

  const addToWishlist = (item: WishlistItem) => {
    setWishlist((prev) => prev.some(w => w.id === item.id) ? prev : [...prev, item]);
  };

  const removeFromWishlist = (id: string) => {
    setWishlist((prev) => prev.filter(item => item.id !== id));
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  return (
    <AppContext.Provider value={{ cart, addToCart, clearCart, removeFromCart, wishlist, addToWishlist, removeFromWishlist, clearWishlist }}>
      {children}
    </AppContext.Provider>
  );
}; 