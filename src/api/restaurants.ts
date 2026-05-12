import {apiGet} from './client';
import {
  RestaurantListResponse,
  RestaurantItemsResponse,
} from '../types';
import {DEFAULT_LOCATION, PAGINATION} from '../utils/constants';

/**
 * Fetch paginated list of restaurants
 */
export async function fetchRestaurants(params: {
  page?: number;
  limit?: number;
  latitude?: number;
  longitude?: number;
}): Promise<RestaurantListResponse> {
  const {
    page = PAGINATION.INITIAL_PAGE,
    limit = PAGINATION.DEFAULT_LIMIT,
    latitude = DEFAULT_LOCATION.latitude,
    longitude = DEFAULT_LOCATION.longitude,
  } = params;

  return apiGet<RestaurantListResponse>('/restaurants', {
    params: {latitude, longitude, limit, page},
  });
}

/**
 * Fetch items for a specific restaurant
 */
export async function fetchRestaurantItems(
  restaurantId: number,
): Promise<RestaurantItemsResponse> {
  return apiGet<RestaurantItemsResponse>(`/restaurants/${restaurantId}/items`);
}
