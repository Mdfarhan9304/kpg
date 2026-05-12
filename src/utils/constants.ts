export const API_BASE_URL = 'https://hub.delivery-kpg.com/api/v2';

export const DEFAULT_LOCATION = {
  latitude: 9.731875299999999,
  longitude: 100.0135929,
};

export const PAGINATION = {
  DEFAULT_LIMIT: 5,
  INITIAL_PAGE: 1,
};

export const MAP_CONFIG = {
  DEFAULT_ZOOM_DELTA: {
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  },
  INITIAL_REGION: {
    ...DEFAULT_LOCATION,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  },
};

export const DEBOUNCE_MS = 500;

export const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org';

export const PLACEHOLDER_IMAGE =
  'https://via.placeholder.com/300x200/DEDEDE/666666?text=No+Image';
