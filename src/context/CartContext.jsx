import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CART_STORAGE_KEY = 'kantinku_cart_v1';
const CartContext = createContext(null);

/**
 * Membuat kunci unik item keranjang berdasarkan menuItemId + opsi + catatan,
 * sehingga menu sama dengan topping berbeda tetap terpisah di keranjang.
 */
function buildCartItemId(menuItemId, selectedOptions = [], notes = '') {
  const optKey = [...selectedOptions]
    .map((o) => `${o.group || ''}:${o.label}`)
    .sort()
    .join('|');
  return `${menuItemId}__${optKey}__${notes.trim()}`;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Abaikan error penyimpanan jika kuota penuh
    }
  }, [items]);

  /**
   * Menambah item ke keranjang (mendukung multi-tenant sekaligus).
   */
  const addItem = (item) => {
    const qtyToAdd = item.qty || 1;
    const selectedOptions = item.selectedOptions || [];
    const notes = item.notes || '';
    const extraPrice = selectedOptions.reduce(
      (sum, opt) => sum + (opt.extraPrice || 0),
      0
    );
    const unitPrice = (item.price || 0) + extraPrice;
    const cartItemId =
      item.cartItemId ||
      buildCartItemId(item.menuItemId || item.id, selectedOptions, notes);

    setItems((prev) => {
      const existing = prev.find((i) => i.cartItemId === cartItemId);
      if (existing) {
        return prev.map((i) =>
          i.cartItemId === cartItemId ? { ...i, qty: i.qty + qtyToAdd } : i
        );
      }
      return [
        ...prev,
        {
          cartItemId,
          menuItemId: item.menuItemId || item.id,
          tenantId: item.tenantId,
          tenantName: item.tenantName || 'Kantin',
          name: item.name,
          emoji: item.emoji || '🍽️',
          price: unitPrice,
          qty: qtyToAdd,
          selectedOptions,
          notes,
        },
      ];
    });
  };

  const removeItem = (cartItemId) => {
    setItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
  };

  const updateQty = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeItem(cartItemId);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.cartItemId === cartItemId ? { ...i, qty: newQty } : i))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  // Mengelompokkan item berdasarkan tenant agar mudah dibaca di halaman Keranjang
  const groupedByTenant = useMemo(() => {
    const map = new Map();
    for (const item of items) {
      if (!map.has(item.tenantId)) {
        map.set(item.tenantId, {
          tenantId: item.tenantId,
          tenantName: item.tenantName,
          items: [],
          subtotal: 0,
        });
      }
      const group = map.get(item.tenantId);
      group.items.push(item);
      group.subtotal += item.price * item.qty;
    }
    return Array.from(map.values());
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQty,
        clearCart,
        total,
        itemCount,
        groupedByTenant,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart harus dipakai di dalam CartProvider');
  }
  return ctx;
}
