import {useInfiniteQuery} from '@tanstack/react-query';
import {fetchRestaurants} from '../api/restaurants';
import {RestaurantListResponse} from '../types';

/**
 * Custom hook for paginated restaurant list fetching.
 * Uses TanStack Query's useInfiniteQuery for automatic pagination.
 *
 * Features:
 * - Automatic page tracking
 * - Cached results
 * - Built-in loading, error, and refetch states
 * - Pull-to-refresh support
 */
export function useRestaurants() {
  const query = useInfiniteQuery<RestaurantListResponse>({
    queryKey: ['restaurants'],
    queryFn: ({pageParam}) =>
      fetchRestaurants({page: pageParam as number}),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.has_more) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
  });

  // Flatten all pages into a single array
  const restaurants =
    query.data?.pages.flatMap((page) => page.restaurants) ?? [];

  // Deduplicate by ID (handles edge case of duplicate data across pages)
  const uniqueRestaurants = Array.from(
    new Map(restaurants.map((r) => [r.id, r])).values(),
  );

  return {
    restaurants: uniqueRestaurants,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    isFetchingNextPage: query.isFetchingNextPage,
    hasNextPage: query.hasNextPage,
    fetchNextPage: query.fetchNextPage,
    refetch: query.refetch,
    isRefetching: query.isRefetching,
  };
}
