import React, {useCallback, useMemo} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {FlashList} from '@shopify/flash-list';
import {useRoute, useNavigation, RouteProp} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useRestaurantItems} from '../hooks/useRestaurantItems';
import {useFavoritesStore} from '../store/favoritesStore';
import {useCartStore} from '../store/cartStore';
import ItemCard from '../components/restaurant/ItemCard';
import ItemCardSkeleton from '../components/skeleton/ItemCardSkeleton';
import ErrorView from '../components/common/ErrorView';
import EmptyView from '../components/common/EmptyView';
import {RootStackParamList, RestaurantItem, Restaurant} from '../types';
import {colors, spacing, fontSizes, borderRadius, shadows} from '../theme';
import {
  formatDistance,
  formatDeliveryTime,
  formatPrice,
} from '../utils/formatters';

type RouteProps = RouteProp<RootStackParamList, 'RestaurantDetail'>;

const RestaurantDetailScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation();
  const {restaurant} = route.params;

  const {categorizedItems, allItems, isLoading, isError, error, refetch} =
    useRestaurantItems(restaurant.id);

  const isFavorite = useFavoritesStore((s) => s.isFavorite(restaurant.id));
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);
  const totalItems = useCartStore((s) => s.getTotalItems());
  const totalPrice = useCartStore((s) => s.getTotalPrice());

  const handleToggleFavorite = useCallback(() => {
    toggleFavorite(restaurant.id);
  }, [toggleFavorite, restaurant.id]);

  const listData = useMemo(() => {
    const data: Array<
      | {type: 'header'; category: string}
      | {type: 'item'; item: RestaurantItem}
    > = [];

    categorizedItems.forEach(({category, items}) => {
      data.push({type: 'header', category});
      items.forEach((item) => {
        data.push({type: 'item', item});
      });
    });

    return data;
  }, [categorizedItems]);

  const renderItem = useCallback(
    ({item}: {item: (typeof listData)[0]}) => {
      if (item.type === 'header') {
        return (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{item.category}</Text>
          </View>
        );
      }
      return <ItemCard item={item.item} />;
    },
    [],
  );

  const keyExtractor = useCallback(
    (item: (typeof listData)[0], index: number) => {
      if (item.type === 'header') {
        return `header-${item.category}-${index}`;
      }
      return `item-${item.item.id}-${index}`;
    },
    [],
  );

  const getItemType = useCallback((item: (typeof listData)[0]) => {
    return item.type;
  }, []);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        {renderRestaurantHeader(restaurant, isFavorite, handleToggleFavorite, navigation)}
        <View style={styles.skeletonList}>
          {[1, 2, 3, 4, 5].map((i) => (
            <ItemCardSkeleton key={i} />
          ))}
        </View>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        {renderRestaurantHeader(restaurant, isFavorite, handleToggleFavorite, navigation)}
        <ErrorView
          message={error?.message || 'Failed to load menu items'}
          onRetry={refetch}
        />
      </View>
    );
  }

  if (allItems.length === 0) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        {renderRestaurantHeader(restaurant, isFavorite, handleToggleFavorite, navigation)}
        <EmptyView
          title="Menu unavailable"
          message="This restaurant hasn't added any items yet."
          icon="food-off-outline"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <FlashList
        data={listData}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemType={getItemType}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            {renderRestaurantHeader(
              restaurant,
              isFavorite,
              handleToggleFavorite,
              navigation,
            )}
          </View>
        }
        contentContainerStyle={
          totalItems > 0 ? {paddingBottom: 80} : undefined
        }
      />

      {totalItems > 0 && (
        <View style={styles.cartFooter}>
          <View style={styles.cartInfo}>
            <Text style={styles.cartItemCount}>
              {totalItems} item{totalItems > 1 ? 's' : ''}
            </Text>
            <Text style={styles.cartTotal}>{formatPrice(totalPrice)}</Text>
          </View>
          <TouchableOpacity style={styles.cartButton} activeOpacity={0.8}>
            <Text style={styles.cartButtonText}>View Cart</Text>
            <Icon name="arrow-right" size={18} color={colors.primary} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};
function renderRestaurantHeader(
  restaurant: Restaurant,
  isFavorite: boolean,
  onToggleFavorite: () => void,
  navigation: {goBack: () => void},
) {
  return (
    <View style={styles.headerContainer}>
      <Image
        source={{uri: restaurant.image_url}}
        style={styles.heroImage}
        resizeMode="cover"
      />
      <View style={styles.heroOverlay} />

      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}>
          <Icon name="arrow-left" size={22} color={colors.textInverse} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={onToggleFavorite}
          activeOpacity={0.7}>
          <Icon
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorite ? colors.heart : colors.textInverse}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Image
            source={{uri: restaurant.logo_url}}
            style={styles.logo}
            resizeMode="cover"
          />
          <View style={styles.infoText}>
            <Text style={styles.restaurantName} numberOfLines={1}>
              {restaurant.name}
            </Text>
            <Text style={styles.restaurantDesc} numberOfLines={1}>
              {restaurant.description}
            </Text>
          </View>
        </View>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Icon name="star" size={16} color={colors.star} />
            <Text style={styles.metaText}>
              {restaurant.rating}{' '}
              <Text style={styles.metaSub}>({restaurant.rating_count})</Text>
            </Text>
          </View>
          <View style={styles.metaDot} />
          <View style={styles.metaItem}>
            <Icon name="map-marker-outline" size={16} color={colors.textSecondary} />
            <Text style={styles.metaText}>
              {formatDistance(restaurant.distance)}
            </Text>
          </View>
          <View style={styles.metaDot} />
          <View style={styles.metaItem}>
            <Icon name="clock-outline" size={16} color={colors.textSecondary} />
            <Text style={styles.metaText}>
              {formatDeliveryTime(restaurant.delivery_time)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerContainer: {
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: 220,
    backgroundColor: colors.skeleton,
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 220,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  topBar: {
    position: 'absolute',
    top: spacing.huge,
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCard: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    marginTop: -40,
    marginBottom: spacing.lg,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.lg,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  logo: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.skeleton,
    borderWidth: 2,
    borderColor: colors.borderLight,
  },
  infoText: {
    flex: 1,
  },
  restaurantName: {
    fontSize: fontSizes.h3,
    fontWeight: '800',
    color: colors.text,
  },
  restaurantDesc: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: fontSizes.sm,
    fontWeight: '500',
    color: colors.text,
  },
  metaSub: {
    color: colors.textMuted,
    fontWeight: '400',
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: colors.mutedDark,
  },
  sectionHeader: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.sm,
    backgroundColor: colors.background,
  },
  sectionTitle: {
    fontSize: fontSizes.xl,
    fontWeight: '700',
    color: colors.text,
    textTransform: 'capitalize',
  },
  skeletonList: {
    flex: 1,
  },
  cartFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    paddingBottom: spacing.xl,
    borderTopLeftRadius: borderRadius.lg,
    borderTopRightRadius: borderRadius.lg,
    ...shadows.xl,
  },
  cartInfo: {
    flex: 1,
  },
  cartItemCount: {
    fontSize: fontSizes.sm,
    fontWeight: '500',
    color: colors.secondary,
  },
  cartTotal: {
    fontSize: fontSizes.xl,
    fontWeight: '800',
    color: colors.secondary,
  },
  cartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.xl,
    gap: spacing.sm,
  },
  cartButtonText: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    color: colors.primary,
  },
});

export default RestaurantDetailScreen;
