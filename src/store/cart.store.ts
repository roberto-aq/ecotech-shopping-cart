import toast from 'react-hot-toast';
import type { CartItem, Product } from '../types';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartState {
  // Atributos
  cart: CartItem[];
  isOpen: boolean;

  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      // Estado Inicial
      cart: [],
      isOpen: false,

      //   Acciones
      addToCart: (product: Product) => {
        const cart = get().cart;
        const existingItem = cart.find(
          item => item.id === product.id
        );

        if (existingItem) {
          set({
            cart: cart.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });

          toast.success(`Se agrego otra unidad de ${product.name}`);
        } else {
          set({
            cart: [...cart, { ...product, quantity: 1 }],
          });

          toast.success(`Se agrego ${product.name} al carrito`);
        }
      },

      removeFromCart: (productId: number) => {
        set({
          cart: get().cart.filter(item => item.id !== productId),
        });
      },

      updateQuantity: (productId: number, quantity: number) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }

        set({
          cart: get().cart.map(item =>
            item.id === productId
              ? {
                  ...item,
                  quantity,
                }
              : item
          ),
        });
      },

      clearCart: () => {
        set({ cart: [] });
      },

      openCart: () => {
        set({ isOpen: true });
      },

      closeCart: () => {
        set({ isOpen: false });
      },

      toggleCart: () => {
        set({ isOpen: !get().isOpen });
      },
    }),
    {
      name: 'cart-storage',
      partialize: state => ({ cart: state.cart }),
    }
  )
);

// Obtener el total de Items, Obtener el total a pagar del carrito
export const selectTotalItems = (state: CartState) =>
  state.cart.reduce((total, item) => total + item.quantity, 0);

export const selectTotalPrice = (state: CartState) =>
  state.cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
