"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { CartItem } from "@/types/ecommerce";

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotal: number;
  addItem: (item: CartItem) => void;
  removeItem: (productId: number, colorName: string, size: string) => void;
  updateQuantity: (
    productId: number,
    colorName: string,
    size: string,
    quantity: number
  ) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((newItem: CartItem) => {
    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.productId === newItem.productId &&
          item.colorName === newItem.colorName &&
          item.size === newItem.size
      );

      if (existingIdx === -1) {
        return [...prev, newItem];
      }

      return prev.map((item, idx) =>
        idx === existingIdx
          ? { ...item, quantity: item.quantity + newItem.quantity }
          : item
      );
    });
  }, []);

  const removeItem = useCallback(
    (productId: number, colorName: string, size: string) => {
      setItems((prev) =>
        prev.filter(
          (item) =>
            !(
              item.productId === productId &&
              item.colorName === colorName &&
              item.size === size
            )
        )
      );
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: number, colorName: string, size: string, quantity: number) => {
      if (quantity <= 0) {
        removeItem(productId, colorName, size);
        return;
      }

      setItems((prev) =>
        prev.map((item) =>
          item.productId === productId &&
          item.colorName === colorName &&
          item.size === size
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeItem]
  );

  const value = useMemo(() => {
    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    return {
      items,
      totalCount,
      subtotal,
      addItem,
      removeItem,
      updateQuantity,
    };
  }, [items, addItem, removeItem, updateQuantity]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
