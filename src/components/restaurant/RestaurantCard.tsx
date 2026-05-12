import React, {useCallback} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {MaterialCommunityIcons as Icon} from '@expo/vector-icons';
import {Restaurant} from '../../types';
import {colors, spacing, fontSizes, borderRadius, shadows} from '../../theme';
import {formatDistance, formatDeliveryTime} from '../../utils/formatters';

const {width: SCREEN_WIDTH} = Dimensions.get('window');

interface RestaurantCardProps {
  restaurant: Restaurant;
  onPress: (restaurant: Restaurant) => void;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({
  restaurant,
  onPress,
}) => {
  const handlePress = useCallback(() => {
    onPress(restaurant);
  }, [restaurant, onPress]);

  const isInactive = restaurant.is_active === 0;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
      activeOpacity={0.85}
      disabled={isInactive}>
      <View style={styles.imageContainer}>
        <Image
          source={{uri: restaurant.image_url}}
          style={styles.image}
          resizeMode="cover"
        />

        {restaurant.is_sponsored && (
          <View style={styles.sponsoredBadge}>
            <Text style={styles.sponsoredText}>Sponsored</Text>
          </View>
        )}

        {isInactive && (
          <View style={styles.inactiveOverlay}>
            <Text style={styles.inactiveText}>Currently Closed</Text>
          </View>
        )}

        {restaurant.is_ecofriendly && (
          <View style={styles.ecoBadge}>
            <Icon name="leaf" size={14} color="#38A169" />
          </View>
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Image
            source={{uri: restaurant.logo_url}}
            style={styles.logo}
            resizeMode="cover"
          />
          <View style={styles.headerText}>
            <Text style={styles.name} numberOfLines={1}>
              {restaurant.name}
            </Text>
            <Text style={styles.description} numberOfLines={1}>
              {restaurant.description}
            </Text>
          </View>
        </View>

        <View style={styles.badgesRow}>
          <View style={styles.badge}>
            <Icon name="star" size={14} color={colors.star} />
            <Text style={styles.badgeText}>
              {restaurant.rating}{' '}
              <Text style={styles.badgeSubText}>
                ({restaurant.rating_count})
              </Text>
            </Text>
          </View>

          <View style={styles.badge}>
            <Icon name="map-marker-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.badgeText}>
              {formatDistance(restaurant.distance)}
            </Text>
          </View>

          <View style={styles.badge}>
            <Icon name="clock-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.badgeText}>
              {formatDeliveryTime(restaurant.delivery_time)}
            </Text>
          </View>

          {restaurant.has_selfpickup && (
            <View style={[styles.badge, styles.pickupBadge]}>
              <Icon name="shopping-outline" size={12} color={colors.primary} />
              <Text style={[styles.badgeText, styles.pickupText]}>Pickup</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    marginHorizontal: spacing.lg,
    marginVertical: spacing.sm,
    overflow: 'hidden',
    ...shadows.md,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: colors.skeleton,
  },
  sponsoredBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.xs,
  },
  sponsoredText: {
    fontSize: fontSizes.xs,
    fontWeight: '700',
    color: colors.secondary,
  },
  inactiveOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inactiveText: {
    fontSize: fontSizes.lg,
    fontWeight: '700',
    color: colors.textInverse,
  },
  ecoBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.successLight,
    padding: spacing.xs,
    borderRadius: borderRadius.round,
  },
  content: {
    padding: spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.skeleton,
    borderWidth: 2,
    borderColor: colors.borderLight,
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontSize: fontSizes.xl,
    fontWeight: '700',
    color: colors.text,
  },
  description: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.borderLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.xl,
    gap: 4,
  },
  badgeText: {
    fontSize: fontSizes.sm,
    fontWeight: '500',
    color: colors.text,
  },
  badgeSubText: {
    color: colors.textMuted,
    fontWeight: '400',
  },
  pickupBadge: {
    backgroundColor: 'rgba(255, 204, 0, 0.15)',
    borderWidth: 1,
    borderColor: colors.primaryLight,
  },
  pickupText: {
    color: colors.primaryDark,
  },
});

export default React.memo(RestaurantCard);
