import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Product = {
  id: number;
  name?: string;
  nameEn?: string;
  nameAr?: string;
  slug?: string;
  price: number | string;
  image?: string;
  images?: Array<{ src: string; alt?: string }>;
  category?: string;
  categories?: Array<{ id: number; name: string; slug: string }>;
  quantity?: number;
  totalPrice?: number;
};

export type CartItem = Product & {
  quantity: number;
};

type CartState = {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addToCart: (product) =>
        set((state) => {
          const existingItem = state.items.find((item) => item.id === product.id);
          const quantity = Math.max(1, Number(product.quantity || 1));
          const price = Number(product.price || 0);
          const cartProduct = {
            ...product,
            price,
            image: product.image || product.images?.[0]?.src,
          };

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === product.id
                  ? {
                      ...item,
                      ...cartProduct,
                      quantity: item.quantity + quantity,
                      totalPrice: price * (item.quantity + quantity),
                    }
                  : item
              ),
            };
          }

          return {
            items: [
              ...state.items,
              { ...cartProduct, quantity, totalPrice: price * quantity },
            ],
          };
        }),

      removeFromCart: (id) =>
        set((state) => ({
          items: state.items.filter((p) => p.id !== id),
        })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => item.id !== id)
              : state.items.map((item) =>
                  item.id === id
                    ? {
                        ...item,
                        quantity,
                        totalPrice: Number(item.price) * quantity,
                      }
                    : item
                ),
        })),

      clearCart: () => set({ items: [] }),

      getTotalItems: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),

      getTotalPrice: () =>
        get().items.reduce(
          (sum, item) => sum + Number(item.price) * item.quantity,
          0
        ),
    }),
    {
      name: "freeze-dry-cart",
    }
  )
);
