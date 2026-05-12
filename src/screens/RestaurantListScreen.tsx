import React, {useCallback, useMemo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  StatusBar,
} from 'react-native';
import {FlashList} from '@shopify/flash-list';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useRestaurants} from '../hooks/useRestaurants';
import {useNetworkStatus} from '../hooks/useNetworkStatus';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import RestaurantCardSkeleton from '../components/skeleton/RestaurantCardSkeleton';
import ErrorView from '../components/common/ErrorView';
import EmptyView from '../components/common/EmptyView';
import OfflineView from '../components/common/OfflineView';
import {Restaurant, RootStackParamList} from '../types';
import {colors, spacing, fontSizes, borderRadius} from '../theme';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'MainTabs'
>;

const RestaurantListScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const {isConnected} = useNetworkStatus();
  const {
    restaurants,
    isLoading,
    isError,
    error,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
    isRefetching,
  } = useRestaurants();

  const handleRestaurantPress = useCallback(
    (restaurant: Restaurant) => {
      navigation.navigate('RestaurantDetail', {restaurant});
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({item}: {item: Restaurant}) => (
      <RestaurantCard restaurant={item} onPress={handleRestaurantPress} />
    ),
    [handleRestaurantPress],
  );

  const keyExtractor = useCallback(
    (item: Restaurant, index: number) => `restaurant-${item.id}-${index}`,
    [],
  );

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const ListFooter = useMemo(() => {
    if (isFetchingNextPage) {
      return (
        <View style={styles.footer}>
          <ActivityIndicator size="small" color={colors.primary} />
          <Text style={styles.footerText}>Loading more...</Text>
        </View>
      );
    }
    if (!hasNextPage && restaurants.length > 0) {
      return (
        <View style={styles.footer}>
          <Text style={styles.footerText}>You've seen all restaurants</Text>
        </View>
      );
    }
    return null;
  }, [isFetchingNextPage, hasNextPage, restaurants.length]);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Restaurants</Text>
          <Text style={styles.headerSubtitle}>Find your favorite food</Text>
        </View>
        <View style={styles.skeletonList}>
          {[1, 2, 3].map((i) => (
            <RestaurantCardSkeleton key={i} />
          ))}
        </View>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Restaurants</Text>
        </View>
        <ErrorView
          message={error?.message || 'Failed to load restaurants'}
          onRetry={refetch}
        />
      </View>
    );
  }

  if (restaurants.length === 0) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Restaurants</Text>
        </View>
        <EmptyView
          title="No restaurants found"
          message="There are no restaurants available in your area at the moment."
          icon="store-off-outline"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Restaurants</Text>
        <Text style={styles.headerSubtitle}>
          {restaurants.length} restaurants near you
        </Text>
      </View>

      {!isConnected && <OfflineView />}

      <FlashList
        data={restaurants}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={ListFooter}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.huge,
    paddingBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
    shadowColor: colors.secondary,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  headerTitle: {
    fontSize: fontSizes.h1,
    fontWeight: '800',
    color: colors.text,
  },
  headerSubtitle: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  listContent: {
    paddingVertical: spacing.sm,
  },
  skeletonList: {
    flex: 1,
    paddingTop: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.sm,
  },
  footerText: {
    fontSize: fontSizes.sm,
    color: colors.textMuted,
  },
});

export default RestaurantListScreen;
