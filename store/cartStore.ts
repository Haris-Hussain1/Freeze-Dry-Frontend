import { create } from "zustand";

export type Product = {
  id: number;
  name: string;
  price: number;
  image?: string;
};

type CartState = {
  items: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>((set) => ({
  items: [],

  addToCart: (product) =>
    set((state) => ({
      items: [...state.items, product]
    })),

  removeFromCart: (id) =>
    set((state) => ({
      items: state.items.filter((p) => p.id !== id)
    })),

  clearCart: () => set({ items: [] })
}));