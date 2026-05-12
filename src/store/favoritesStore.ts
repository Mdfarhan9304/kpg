import {create} from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@delivery_kpg_favorites';

interface FavoritesState {
  favorites: Set<number>; // restaurant IDs
  isLoaded: boolean;

  // Actions
  toggleFavorite: (restaurantId: number) => void;
  isFavorite: (restaurantId: number) => boolean;
  loadFavorites: () => Promise<void>;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: new Set<number>(),
  isLoaded: false,

  toggleFavorite: (restaurantId: number) => {
    set((state) => {
      const newFavorites = new Set(state.favorites);
      if (newFavorites.has(restaurantId)) {
        newFavorites.delete(restaurantId);
      } else {
        newFavorites.add(restaurantId);
      }
   
      AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(Array.from(newFavorites)),
      ).catch(console.error);

      return {favorites: newFavorites};
    });
  },

  isFavorite: (restaurantId: number) => {
    return get().favorites.has(restaurantId);
  },

  loadFavorites: async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as number[];
        set({favorites: new Set(parsed), isLoaded: true});
      } else {
        set({isLoaded: true});
      }
    } catch (error) {
      console.error('Failed to load favorites:', error);
      set({isLoaded: true});
    }
  },
}));
