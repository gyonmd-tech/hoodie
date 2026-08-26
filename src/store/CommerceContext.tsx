import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CartItem, Product } from "../types";

interface CommerceValue {
  items: CartItem[];
  wishlistIds: string[];
  compareIds: string[];
  recentlyViewedIds: string[];
  stockAlertIds: string[];
  promo: string | null;
  cartCount: number;
  subtotal: number;
  addToCart: (
    product: Product,
    size?: string,
    color?: string,
    quantity?: number,
  ) => void;
  updateQuantity: (
    productId: string,
    size: string,
    color: string,
    delta: number,
  ) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  toggleCompare: (productId: string) => void;
  recordView: (productId: string) => void;
  toggleStockAlert: (productId: string, size: string) => void;
  applyPromo: (code: string) => boolean;
}

const CommerceContext = createContext<CommerceValue | null>(null);

function stored<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function CommerceProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() =>
    stored("hoodie-cart", []),
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    stored("hoodie-wishlist", []),
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    stored("hoodie-compare", []),
  );
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    stored("hoodie-recent", []),
  );
  const [stockAlertIds, setStockAlertIds] = useState<string[]>(() =>
    stored("hoodie-stock-alerts", []),
  );
  const [promo, setPromo] = useState<string | null>(() =>
    stored("hoodie-promo", null),
  );

  useEffect(
    () => localStorage.setItem("hoodie-cart", JSON.stringify(items)),
    [items],
  );
  useEffect(
    () => localStorage.setItem("hoodie-wishlist", JSON.stringify(wishlistIds)),
    [wishlistIds],
  );
  useEffect(
    () => localStorage.setItem("hoodie-compare", JSON.stringify(compareIds)),
    [compareIds],
  );
  useEffect(
    () =>
      localStorage.setItem("hoodie-recent", JSON.stringify(recentlyViewedIds)),
    [recentlyViewedIds],
  );
  useEffect(
    () =>
      localStorage.setItem(
        "hoodie-stock-alerts",
        JSON.stringify(stockAlertIds),
      ),
    [stockAlertIds],
  );
  useEffect(
    () => localStorage.setItem("hoodie-promo", JSON.stringify(promo)),
    [promo],
  );

  const addToCart = (
    product: Product,
    size = product.sizes[0] || "ONE SIZE",
    color = product.colors[0]?.name || "Default",
    quantity = 1,
  ) => {
    const availableSize = product.sizes.find(
      (candidate) => (product.stock?.[candidate] ?? 1) > 0,
    );
    const resolvedSize =
      (product.stock?.[size] ?? 1) > 0 ? size : availableSize || size;
    if ((product.stock?.[resolvedSize] ?? 1) < 1) return;
    setItems((current) => {
      const existing = current.find(
        (item) =>
          item.product.id === product.id &&
          item.size === resolvedSize &&
          item.color === color,
      );
      return existing
        ? current.map((item) =>
            item === existing
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          )
        : [...current, { product, size: resolvedSize, color, quantity }];
    });
  };

  const updateQuantity = (
    productId: string,
    size: string,
    color: string,
    delta: number,
  ) =>
    setItems(
      (current) =>
        current
          .map((item) => {
            if (
              item.product.id !== productId ||
              item.size !== size ||
              item.color !== color
            )
              return item;
            const quantity = item.quantity + delta;
            return quantity > 0 ? { ...item, quantity } : null;
          })
          .filter(Boolean) as CartItem[],
    );

  const removeItem = (productId: string, size: string, color: string) =>
    setItems((current) =>
      current.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.size === size &&
            item.color === color
          ),
      ),
    );

  const toggleWishlist = (productId: string) =>
    setWishlistIds((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );

  const toggleCompare = (productId: string) =>
    setCompareIds((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : current.length < 3
          ? [...current, productId]
          : current,
    );

  const recordView = (productId: string) =>
    setRecentlyViewedIds((current) =>
      [productId, ...current.filter((id) => id !== productId)].slice(0, 6),
    );

  const toggleStockAlert = (productId: string, size: string) => {
    const key = `${productId}:${size}`;
    setStockAlertIds((current) =>
      current.includes(key)
        ? current.filter((id) => id !== key)
        : [...current, key],
    );
  };

  const applyPromo = (code: string) => {
    const normalized = code.trim().toUpperCase();
    const valid = ["HOODIE10", "BRUTALIST", "UNIFORM15"].includes(normalized);
    setPromo(valid ? normalized : null);
    return valid;
  };

  const value = useMemo(
    () => ({
      items,
      wishlistIds,
      compareIds,
      recentlyViewedIds,
      stockAlertIds,
      promo,
      cartCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
      ),
      addToCart,
      updateQuantity,
      removeItem,
      clearCart: () => setItems([]),
      toggleWishlist,
      toggleCompare,
      recordView,
      toggleStockAlert,
      applyPromo,
    }),
    [items, wishlistIds, compareIds, recentlyViewedIds, stockAlertIds, promo],
  );

  return (
    <CommerceContext.Provider value={value}>
      {children}
    </CommerceContext.Provider>
  );
}

export function useCommerce() {
  const context = useContext(CommerceContext);
  if (!context)
    throw new Error("useCommerce must be used within CommerceProvider");
  return context;
}
