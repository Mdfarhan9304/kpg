// Restaurant Types 

export interface Restaurant {
  id: number;
  name: string;
  description: string;
  logo_url: string;
  image_url: string;
  rating: string;
  rating_count: number;
  distance: number;
  is_active: number;
  is_pinned: number;
  is_sponsored: boolean;
  is_ecofriendly: boolean;
  is_pureveg: boolean;
  delivery_time: string;
  has_selfpickup: boolean;
}

export interface RestaurantListResponse {
  restaurants: Restaurant[];
  page: number;
  has_more: boolean;
}

// Restaurant Item Types 

export interface AddonCategory {
  id: number;
  name: string;
  addons: Addon[];
}

export interface Addon {
  id: number;
  name: string;
  price: string;
}

export interface RestaurantItem {
  id: number;
  restaurant_id?: number;
  item_category_id: number;
  name: string;
  price: string;
  old_price: string;
  image: string | null;
  image_id?: number | null;
  is_recommended: number | boolean;
  is_popular: number | boolean;
  is_new: number | boolean;
  manage_stock?: boolean;
  stock_qty?: number;
  deleted_at?: string | null;
  desc?: string | null;
  tags?: string[] | null;
  placeholder_image?: string | null;
  is_active?: boolean;
  is_veg: number | boolean;
  order_column?: number | null;
  category_name?: string;
  addon_categories: AddonCategory[];
}

export interface ItemCategory {
  id: number;
  name: string;
}

export interface RestaurantItemsResponse {
  items: RestaurantItem[];
  categories: ItemCategory[];
  recommended?: RestaurantItem[];
}

// For the grouped view (original API format)
export interface RestaurantItemsGrouped {
  items: Record<string, RestaurantItem[]>;
  recommended: RestaurantItem[];
}

// Cart Types 

export interface CartItem {
  item: RestaurantItem;
  quantity: number;
}

// Location Types 

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface NominatimAddress {
  display_name: string;
  address: {
    road?: string;
    suburb?: string;
    city?: string;
    state?: string;
    country?: string;
    postcode?: string;
    [key: string]: string | undefined;
  };
}

// Navigation Types 

export type RootStackParamList = {
  MainTabs: undefined;
  RestaurantDetail: {
    restaurant: Restaurant;
  };
  Geolocation: undefined;
};

export type MainTabParamList = {
  Restaurants: undefined;
  Location: undefined;
};

// Network Types 

export type NetworkStatus = 'online' | 'offline' | 'unknown';
