"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const storageKey = "aiza-desserts-cart";

function normalizeItem(dessert, quantity) {
  return {
    id: dessert.id,
    name: dessert.name,
    price: dessert.price,
    quantity: Math.max(1, quantity)
  };
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedItems = window.localStorage.getItem(storageKey);
      if (savedItems) {
        const parsedItems = JSON.parse(savedItems);
        if (Array.isArray(parsedItems)) {
          setItems(parsedItems.filter((item) => item.id && item.name && item.quantity > 0));
        }
      }
    } catch {
      setItems([]);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    window.localStorage.setItem(storageKey, JSON.stringify(items));
  }, [isLoaded, items]);

  function addItem(dessert, quantity) {
    const nextItem = normalizeItem(dessert, quantity);

    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === nextItem.id);

      if (!existingItem) {
        return [...currentItems, nextItem];
      }

      return currentItems.map((item) =>
        item.id === nextItem.id
          ? {
              ...item,
              quantity: item.quantity + nextItem.quantity
            }
          : item
      );
    });
  }

  function updateQuantity(id, quantity) {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, quantity)
            }
          : item
      )
    );
  }

  function removeItem(id) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
  }

  function clearCart() {
    setItems([]);
  }

  const value = useMemo(() => {
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    const knownTotal = items.reduce((sum, item) => sum + (item.price ? item.price * item.quantity : 0), 0);
    const hasUnknownPrice = items.some((item) => !item.price);

    return {
      items,
      totalQuantity,
      knownTotal,
      hasUnknownPrice,
      addItem,
      updateQuantity,
      removeItem,
      clearCart
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart должен использоваться внутри CartProvider");
  }

  return context;
}
