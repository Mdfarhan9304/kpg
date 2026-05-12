import {useQuery} from '@tanstack/react-query';
import {fetchRestaurantItems} from '../api/restaurants';
import {RestaurantItem, ItemCategory} from '../types';

export function useRestaurantItems(restaurantId: number) {
  const query = useQuery({
    queryKey: ['restaurantItems', restaurantId],
    queryFn: () => fetchRestaurantItems(restaurantId),
    enabled: !!restaurantId,
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });

  const categorizedItems: {category: string; items: RestaurantItem[]}[] = [];
  const allItems: RestaurantItem[] = [];
  const categories: ItemCategory[] = query.data?.categories ?? [];

  if (query.data?.items) {
    if (Array.isArray(query.data.items)) {
      const categoryMap = new Map<number, string>();
      categories.forEach((cat) => {
        categoryMap.set(cat.id, cat.name);
      });

      const grouped = new Map<string, RestaurantItem[]>();

      query.data.items.forEach((item) => {
        const categoryName =
          categoryMap.get(item.item_category_id) ||
          item.category_name ||
          'Other';
        if (!grouped.has(categoryName)) {
          grouped.set(categoryName, []);
        }
        grouped.get(categoryName)!.push(item);
        allItems.push(item);
      });

      grouped.forEach((items, category) => {
        categorizedItems.push({category, items});
      });
    } else {
      const itemsRecord = query.data.items as unknown as Record<string, RestaurantItem[]>;

      Object.entries(itemsRecord).forEach(([category, items]) => {
        categorizedItems.push({category, items});
        allItems.push(...items);
      });
    }
  }

  return {
    categorizedItems,
    allItems,
    categories,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
