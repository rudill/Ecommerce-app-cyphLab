"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CartItem } from "@/types/ecommerce";

const STORAGE_KEY = "shop_co_cart_v1";

export const INITIAL_CART_ITEMS: CartItem[] = [
  {
    productId: 102,
    slug: "gradient-graphic-t-shirt",
    title: "Gradient Graphic T-shirt",
    price: 145,
    imageUrl: "/images/product-gradient-graphic-tshirt.png",
    colorName: "White",
    colorHex: "#FFFFFF",
    size: "Large",
    quantity: 1,
  },
  {
    productId: 3,
    slug: "checkered-shirt",
    title: "Checkered Shirt",
    price: 180,
    imageUrl: "/images/product-checkered-shirt.png",
    colorName: "Red",
    colorHex: "#F50606",
    size: "Medium",
    quantity: 1,
  },
  {
    productId: 2,
    slug: "skinny-fit-jeans",
    title: "Skinny Fit Jeans",
    price: 240,
    imageUrl: "/images/product-skinny-jeans.png",
    colorName: "Blue",
    colorHex: "#063AF5",
    size: "Large",
    quantity: 1,
  },
];

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotal: number;
  discountRate: number;
  discountAmount: number;
  deliveryFee: number;
  total: number;
  appliedPromoCode: string | null;
  addItem: (item: CartItem) => void;
  removeItem: (productId: number, colorName: string, size: string) => void;
  updateQuantity: (
    productId: number,
    colorName: string,
    size: string,
    quantity: number
  ) => void;
  applyPromoDiscount: (code: string, rate: number) => void;
  clearCart: () => void;
  restoreDemoCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const [discountRate, setDiscountRate] = useState<number>(0.2);
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          items?: CartItem[];
          discountRate?: number;
          appliedPromoCode?: string | null;
        };
        if (Array.isArray(parsed.items)) {
          setItems(parsed.items);
        }
        if (typeof parsed.discountRate === "number") {
          setDiscountRate(parsed.discountRate);
        }
        if (parsed.appliedPromoCode !== undefined) {
          setAppliedPromoCode(parsed.appliedPromoCode);
        }
      }
    } catch {
      // Ignore malformed storage state
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ items, discountRate, appliedPromoCode })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [items, discountRate, appliedPromoCode, hydrated]);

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

  const applyPromoDiscount = useCallback((code: string, rate: number) => {
    setAppliedPromoCode(code);
    setDiscountRate(rate);
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const restoreDemoCart = useCallback(() => {
    setItems(INITIAL_CART_ITEMS);
    setDiscountRate(0.2);
    setAppliedPromoCode(null);
  }, []);

  const value = useMemo(() => {
    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const discountAmount = Math.round(subtotal * discountRate);
    const deliveryFee = items.length > 0 ? 15 : 0;
    const total = Math.max(0, subtotal - discountAmount + deliveryFee);

    return {
      items,
      totalCount,
      subtotal,
      discountRate,
      discountAmount,
      deliveryFee,
      total,
      appliedPromoCode,
      addItem,
      removeItem,
      updateQuantity,
      applyPromoDiscount,
      clearCart,
      restoreDemoCart,
    };
  }, [
    items,
    discountRate,
    appliedPromoCode,
    addItem,
    removeItem,
    updateQuantity,
    applyPromoDiscount,
    clearCart,
    restoreDemoCart,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
