// context/BasketContext.tsx
'use client';

import React, { createContext, useState, useContext } from 'react';

export interface BasketItemType {
  id: string;
  name: string;
  collection: string;
  color: string;
  nailpolish: string;
  hand?: string | null;
  quantity: number;
}

interface BasketContextProps {
  basketItems: BasketItemType[];
  addToBasket: (item: Omit<BasketItemType, 'quantity'>) => void;
  removeFromBasket: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearBasket: () => void;
}

const BasketContext = createContext<BasketContextProps | undefined>(undefined);

export const useBasket = () => {
  const context = useContext(BasketContext);
  if (!context) {
    throw new Error('useBasket must be used within a BasketProvider');
  }
  return context;
};

export const BasketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [basketItems, setBasketItems] = useState<BasketItemType[]>([]);

  const addToBasket = (item: Omit<BasketItemType, 'quantity'>) => {
    setBasketItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.id === item.id);
      if (existingItem) {
        return prevItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  const removeFromBasket = (itemId: string) => {
    setBasketItems((prevItems) =>
      prevItems.filter((item) => item.id !== itemId)
    );
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromBasket(itemId);
    } else {
      setBasketItems((prevItems) =>
        prevItems.map((item) =>
          item.id === itemId ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearBasket = () => {
    setBasketItems([]);
  };

  const value: BasketContextProps = {
    basketItems,
    addToBasket,
    removeFromBasket,
    updateQuantity,
    clearBasket,
  };

  return (
    <BasketContext.Provider value={value}>{children}</BasketContext.Provider>
  );
};
