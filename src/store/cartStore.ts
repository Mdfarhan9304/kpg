import {create} from 'zustand';
import {CartItem, RestaurantItem} from '../types';

interface CartState {
  items: Record<number, CartItem>; 
  restaurantId: number | null;


  addItem: (item: RestaurantItem) => void;
  removeItem: (itemId: number) => void;
  incrementItem: (itemId: number) => void;
  decrementItem: (itemId: number) => void;
  getItemQuantity: (itemId: number) => number;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: {},
  restaurantId: null,

  addItem: (item: RestaurantItem) => {
    set((state) => {
      const existing = state.items[item.id];
      return {
        items: {
          ...state.items,
          [item.id]: {
            item,
            quantity: existing ? existing.quantity + 1 : 1,
          },
        },
        restaurantId: item.restaurant_id ?? state.restaurantId,
      };
    });
  },

  removeItem: (itemId: number) => {
    set((state) => {
      const newItems = {...state.items};
      delete newItems[itemId];
      return {
        items: newItems,
        restaurantId:
          Object.keys(newItems).length === 0 ? null : state.restaurantId,
      };
    });
  },

  incrementItem: (itemId: number) => {
    set((state) => {
      const existing = state.items[itemId];
      if (!existing) return state;
      return {
        items: {
          ...state.items,
          [itemId]: {
            ...existing,
            quantity: existing.quantity + 1,
          },
        },
      };
    });
  },

  decrementItem: (itemId: number) => {
    set((state) => {
      const existing = state.items[itemId];
      if (!existing) return state;
      if (existing.quantity <= 1) {
        const newItems = {...state.items};
        delete newItems[itemId];
        return {
          items: newItems,
          restaurantId:
            Object.keys(newItems).length === 0 ? null : state.restaurantId,
        };
      }
      return {
        items: {
          ...state.items,
          [itemId]: {
            ...existing,
            quantity: existing.quantity - 1,
          },
        },
      };
    });
  },

  getItemQuantity: (itemId: number) => {
    return get().items[itemId]?.quantity ?? 0;
  },

  getTotalItems: () => {
    return Object.values(get().items).reduce(
      (total, item) => total + item.quantity,
      0,
    );
  },

  getTotalPrice: () => {
    return Object.values(get().items).reduce(
      (total, item) => total + parseFloat(item.item.price) * item.quantity,
      0,
    );
  },

  clearCart: () => {
    set({items: {}, restaurantId: null});
  },
}));
