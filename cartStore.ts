'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Book, CartItem } from '@/types';

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (book: Book, quantity?: number) => void;
  removeItem: (bookId: string) => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (book, quantity = 1) => {
        const items = get().items;
        const existing = items.find((i) => i.book._id === book._id);
        if (existing) {
          set({
            items: items.map((i) =>
              i.book._id === book._id
                ? { ...i, quantity: i.quantity + quantity }
                : i
            ),
          });
        } else {
          set({ items: [...items, { book, quantity }] });
        }
      },

      removeItem: (bookId) => {
        set({ items: get().items.filter((i) => i.book._id !== bookId) });
      },

      updateQuantity: (bookId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(bookId);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.book._id === bookId ? { ...i, quantity } : i
          ),
        });
      },

      clearCart: () => set({ items: [] }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      totalPrice: () =>
        get().items.reduce((sum, i) => sum + i.book.price * i.quantity, 0),
    }),
    {
      name: 'nexus-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
);

// Recently viewed store
interface RecentlyViewedStore {
  books: Book[];
  addBook: (book: Book) => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedStore>()(
  persist(
    (set, get) => ({
      books: [],
      addBook: (book) => {
        const books = get().books.filter((b) => b._id !== book._id);
        set({ books: [book, ...books].slice(0, 10) });
      },
    }),
    { name: 'nexus-recently-viewed' }
  )
);
