import {apiGet} from './client';
import {NominatimAddress, Coordinates} from '../types';
import {NOMINATIM_BASE_URL} from '../utils/constants';

/**
 * Reverse geocode coordinates to an address using Nominatim (OpenStreetMap)
 * Follows Nominatim usage policy:
 * - Identifies with a User-Agent
 * - Should be called with debounce to avoid excessive requests
 */
export async function reverseGeocode(
  coords: Coordinates,
): Promise<NominatimAddress> {
  const response = await apiGet<NominatimAddress>(
    `${NOMINATIM_BASE_URL}/reverse`,
    {
      params: {
        lat: coords.latitude,
        lon: coords.longitude,
        format: 'json',
        addressdetails: 1,
        zoom: 18,
        email: 'developer@delivery-kpg.com', // Required by Nominatim policy
      },
      headers: {
        'User-Agent': 'DeliveryKPG-App/1.0 (developer@delivery-kpg.com)',
      },
      // Use absolute URL (not relative to API_BASE_URL)
      baseURL: '',
    },
  );

  return response;
}
