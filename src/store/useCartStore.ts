'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { STORE_CONFIG } from '@/lib/constants';
import type { CartItem, Product, ProductVariant } from '@/types';

interface CartTotals {
  subtotal: number;
  savings: number;
  itemCount: number;
}

interface CartState extends CartTotals {
  items: CartItem[];
  isOpen: boolean;
  hasHydrated: boolean;

  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;

  setOpen: (open: boolean) => void;
  openCart: () => void;
  closeCart: () => void;
  setHasHydrated: (hydrated: boolean) => void;

  getSubtotal: () => number;
  getTotalSavings: () => number;
  getItemCount: () => number;
}

function computeTotals(items: CartItem[]): CartTotals {
  return items.reduce<CartTotals>(
    (acc, item) => {
      acc.subtotal += item.price * item.quantity;
      const compareAt = item.compareAtPrice ?? item.price;
      if (compareAt > item.price) {
        acc.savings += (compareAt - item.price) * item.quantity;
      }
      acc.itemCount += item.quantity;
      return acc;
    },
    { subtotal: 0, savings: 0, itemCount: 0 }
  );
}

export function getCartItemId(productId: string, variantId: string): string {
  return `${productId}:${variantId}`;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      subtotal: 0,
      savings: 0,
      itemCount: 0,
      isOpen: false,
      hasHydrated: false,

      addItem: (product, variant, quantity = 1) => {
        if (variant.stock <= 0 || quantity <= 0) return;

        const id = getCartItemId(product.id, variant.id);
        const currentItems = get().items;
        const existingIndex = currentItems.findIndex((item) => item.id === id);

        let nextItems: CartItem[];
        if (existingIndex >= 0) {
          nextItems = currentItems.map((item, idx) => {
            if (idx !== existingIndex) return item;
            const nextQty = Math.min(item.quantity + quantity, variant.stock);
            return {
              ...item,
              price: variant.price,
              compareAtPrice: variant.compare_at_price ?? product.compare_at_price,
              maxStock: variant.stock,
              quantity: nextQty,
            };
          });
        } else {
          const clampedQty = Math.min(quantity, variant.stock);
          const newItem: CartItem = {
            id,
            productId: product.id,
            variantId: variant.id,
            slug: product.slug,
            name: product.name,
            image:
              variant.image_url ||
              product.images[0] ||
              '/images/placeholders/product-default.webp',
            category: product.category,
            phoneModel: variant.phone_model,
            color: variant.color,
            wattage: variant.wattage,
            price: variant.price,
            compareAtPrice: variant.compare_at_price ?? product.compare_at_price,
            quantity: clampedQty,
            maxStock: variant.stock,
          };
          nextItems = [...currentItems, newItem];
        }

        set({
          items: nextItems,
          ...computeTotals(nextItems),
        });
      },

      removeItem: (itemId) => {
        const nextItems = get().items.filter(
          (item) => item.id !== itemId && item.variantId !== itemId
        );
        set({
          items: nextItems,
          ...computeTotals(nextItems),
        });
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }

        const nextItems = get().items.map((item) => {
          if (item.id !== itemId && item.variantId !== itemId) return item;
          const clamped = Math.max(1, Math.min(quantity, item.maxStock));
          return { ...item, quantity: clamped };
        });

        set({
          items: nextItems,
          ...computeTotals(nextItems),
        });
      },

      clearCart: () => {
        set({
          items: [],
          subtotal: 0,
          savings: 0,
          itemCount: 0,
        });
      },

      setOpen: (open) => set({ isOpen: open }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      setHasHydrated: (hydrated) => set({ hasHydrated: hydrated }),

      getSubtotal: () => computeTotals(get().items).subtotal,
      getTotalSavings: () => computeTotals(get().items).savings,
      getItemCount: () => computeTotals(get().items).itemCount,
    }),
    {
      name: STORE_CONFIG.cartStorageKey,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          const totals = computeTotals(state.items);
          state.subtotal = totals.subtotal;
          state.savings = totals.savings;
          state.itemCount = totals.itemCount;
          state.hasHydrated = true;
        }
      },
    }
  )
);
