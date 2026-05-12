# 🚀 Delivery KPG

A feature-rich food delivery mobile application built with **Expo** & **TypeScript**. Features restaurant browsing with infinite scroll, detailed menu views with cart management, and map-based location selection using OpenStreetMap.

---

## Features

### Restaurant List
- Paginated data fetching with infinite scroll
- Skeleton loading placeholders
- Pull-to-refresh
- Error state with retry
- Empty state handling
- Offline detection banner

### Restaurant Detail
- Hero image header with restaurant info
- Favorite toggle (persisted via AsyncStorage)
- Menu items grouped by category
- Add/remove with quantity counter
- Cart summary footer
- Veg/Non-veg indicators

### Geolocation Selection
- OpenStreetMap tiles (no Google/Apple Maps)
- Fixed center pin (map moves under pin)
- Real-time address via Nominatim reverse geocoding
- Debounced API calls (500ms)
- Location permission handling (granted/denied/unavailable)
- Auto-center to user location

---

## Screenshots

Simulator captures (iPhone 17 Pro).

### Restaurant list

![Restaurant list with infinite scroll and bottom tabs](assets/screenshot/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20-%202026-05-12%20at%2015.03.32.png)

### Restaurant detail (menu)

![Restaurant detail with hero header and Coffee section](assets/screenshot/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20-%202026-05-12%20at%2015.03.41.png)

### Cart summary

![Menu with items in cart and View Cart footer](assets/screenshot/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20-%202026-05-12%20at%2015.03.49.png)

### Location selection

![Map with delivery location card and Confirm Location](assets/screenshot/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20-%202026-05-12%20at%2015.04.11.png)

---

## 🏗️ Architecture

### Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Framework** | Expo SDK 54 | Managed workflow, easy setup |
| **Language** | TypeScript (strict) | Type safety, better DX |
| **Navigation** | React Navigation v7 | Industry standard stack + tab |
| **Server State** | TanStack Query v5 | Caching, pagination, retry |
| **Client State** | Zustand v5 | Lightweight, minimal boilerplate |
| **Lists** | @shopify/flash-list | Recycling list for performance |
| **Maps** | react-native-maps + OSM UrlTile | OpenStreetMap requirement |
| **Location** | expo-location | Expo-native permissions |
| **Icons** | @expo/vector-icons | Built-in with Expo |
| **HTTP** | Axios | Interceptors, timeout, error normalization |
| **Animations** | react-native-reanimated | Native thread 60fps animations |
| **Persistence** | AsyncStorage | Favorites storage |
| **Network** | @react-native-community/netinfo | Connectivity monitoring |

### Folder Structure

```
src/
├── api/                    # API abstraction layer
│   ├── client.ts           # Axios instance, interceptors, generic helpers
│   ├── restaurants.ts      # Restaurant endpoints
│   └── geocoding.ts        # Nominatim reverse geocoding
├── components/
│   ├── common/             # Reusable UI primitives
│   │   ├── ErrorView.tsx   # Error state with retry
│   │   ├── EmptyView.tsx   # Empty state placeholder
│   │   ├── OfflineView.tsx # Network status indicator
│   │   └── ErrorBoundary.tsx # Global crash recovery
│   ├── restaurant/         # Domain-specific components
│   │   ├── RestaurantCard.tsx  # List item card
│   │   └── ItemCard.tsx        # Menu item with quantity counter
│   └── skeleton/           # Loading placeholders
│       ├── Skeleton.tsx    # Base animated skeleton
│       ├── RestaurantCardSkeleton.tsx
│       └── ItemCardSkeleton.tsx
├── hooks/                  # Custom React hooks
│   ├── useRestaurants.ts   # Infinite query + deduplication
│   ├── useRestaurantItems.ts # Items with category grouping
│   ├── useDebounce.ts      # Value & callback debouncing
│   ├── useLocation.ts      # expo-location permissions & position
│   └── useNetworkStatus.ts # Connectivity polling
├── navigation/
│   └── AppNavigator.tsx    # Stack + Bottom Tab config
├── screens/
│   ├── RestaurantListScreen.tsx
│   ├── RestaurantDetailScreen.tsx
│   └── GeolocationScreen.tsx
├── store/                  # Zustand state management
│   ├── cartStore.ts        # Cart items + quantity
│   └── favoritesStore.ts   # Favorites with AsyncStorage persistence
├── theme/
│   └── index.ts            # Design tokens (colors, fonts, spacing)
├── types/
│   └── index.ts            # TypeScript interfaces & types
└── utils/
    ├── constants.ts        # App-wide constants (API URLs, defaults)
    └── formatters.ts       # Price, distance, time formatters
```

### Design Decisions & Trade-offs

#### Why Expo over React Native CLI?
- **Zero native configuration** — no Xcode/Android Studio setup needed for development
- **OTA updates** — push JS updates without app store review
- **`expo-location`** — built-in permission handling, simpler API than `react-native-geolocation-service`
- **`@expo/vector-icons`** — bundled icon fonts, no linking needed
- **EAS Build** — cloud builds for production

#### Why TanStack Query + Zustand (not Redux)?
- **TanStack Query** handles all server state (API data, caching, pagination, retry) — eliminates 80% of what Redux traditionally manages
- **Zustand** handles client-only state (cart, favorites) with minimal boilerplate
- Combined, they provide better separation of concerns than a single Redux store

#### Why FlashList over FlatList?
- FlashList recycles view components instead of unmounting/remounting, resulting in significantly better scroll performance
- Automatic item size estimation in v2

#### Why Axios over fetch?
- Built-in request/response interceptors for centralized logging and error normalization
- Automatic timeout handling (15s)
- Cleaner error objects with status codes

#### Why OpenStreetMap + UrlTile?
- Assignment requires no Google/Apple Maps
- OSM tiles via `UrlTile` overlay on the default MapView
- Nominatim provides free reverse geocoding with no API key

#### Edge Case Handling
- **Duplicate data**: `useRestaurants` deduplicates by ID across pages using `Map`
- **Missing images**: Fallback placeholder icon when `image` is null
- **Inactive restaurants**: Overlay with "Currently Closed" and disabled press
- **HTML in descriptions**: `stripHtml` utility for item descriptions
- **API failures**: Exponential backoff retry (1s → 2s → 4s, max 10s)
- **Slow networks**: 15s timeout with user-friendly error messages
- **Offline**: NetInfo listener with banner UI + app foreground re-check

---

## 🛠️ Setup Instructions

### Prerequisites
- Node.js ≥ 18
- Expo CLI (`npx expo`)
- iOS Simulator (macOS) or Android Emulator
- OR: Expo Go app on a physical device

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd KPG

# Install dependencies
npm install
```

### Running

```bash
# Start Expo dev server
npx expo start

# Run on iOS Simulator
npm run ios

# Run on Android Emulator
npm run android

# Run in Expo Go (scan QR code)
npx expo start
```

> **Note**: For the map with OpenStreetMap tiles to work, ensure you have internet connectivity. The map uses UrlTile overlay on the default MapView provider.

---

## ⚡ Performance Optimizations

1. **React.memo** on all list item components to prevent unnecessary re-renders
2. **useCallback** for all event handlers passed to child components
3. **useMemo** for computed/derived data (list flattening, deduplication)
4. **FlashList** v2 with automatic view recycling
5. **Native Animated driver** for skeleton shimmer effects
6. **Debounced geocoding** (500ms) to prevent API spam on map movement
7. **TanStack Query stale time** (5 min) to reduce redundant network requests

---

## 📋 API Documentation

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/restaurants` | GET | Paginated restaurant list |
| `/restaurants/{id}/items` | GET | Menu items for a restaurant |

**Base URL**: `https://hub.delivery-kpg.com/api/v2`

---

## 🎨 Design Specifications

- **Primary Font**: Fira Sans
- **Secondary Font**: Inter  
- **Primary Color**: `#FFCC00`
- **Secondary Color**: `#000000`
- **Muted Color**: `#DEDEDE`
