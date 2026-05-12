import React, {useCallback} from 'react';
import {View, Text, Image, StyleSheet, TouchableOpacity} from 'react-native';
import {MaterialCommunityIcons as Icon} from '@expo/vector-icons';
import {RestaurantItem} from '../../types';
import {colors, spacing, fontSizes, borderRadius} from '../../theme';
import {formatPrice, stripHtml} from '../../utils/formatters';
import {useCartStore} from '../../store/cartStore';

interface ItemCardProps {
  item: RestaurantItem;
}

const ItemCard: React.FC<ItemCardProps> = ({item}) => {
  const quantity = useCartStore((state) => state.getItemQuantity(item.id));
  const addItem = useCartStore((state) => state.addItem);
  const incrementItem = useCartStore((state) => state.incrementItem);
  const decrementItem = useCartStore((state) => state.decrementItem);

  const handleAdd = useCallback(() => {
    addItem(item);
  }, [addItem, item]);

  const handleIncrement = useCallback(() => {
    incrementItem(item.id);
  }, [incrementItem, item.id]);

  const handleDecrement = useCallback(() => {
    decrementItem(item.id);
  }, [decrementItem, item.id]);

  const hasImage = item.image && item.image !== '';
  const description = stripHtml(item.desc);
  const hasOldPrice =
    item.old_price && parseFloat(item.old_price) > 0;
  const isVeg = item.is_veg === 1 || item.is_veg === true;

  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <View style={styles.vegRow}>
          <View
            style={[
              styles.vegIndicator,
              {borderColor: isVeg ? colors.veg : colors.nonVeg},
            ]}>
            <View
              style={[
                styles.vegDot,
                {backgroundColor: isVeg ? colors.veg : colors.nonVeg},
              ]}
            />
          </View>
          {item.is_new ? (
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>NEW</Text>
            </View>
          ) : null}
          {item.is_popular ? (
            <View style={styles.popularBadge}>
              <Icon name="fire" size={12} color={colors.warning} />
              <Text style={styles.popularText}>Popular</Text>
            </View>
          ) : null}
        </View>

        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>

        {description ? (
          <Text style={styles.description} numberOfLines={2}>
            {description}
          </Text>
        ) : null}

        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>
          {hasOldPrice && (
            <Text style={styles.oldPrice}>{formatPrice(item.old_price)}</Text>
          )}
        </View>
      </View>

      <View style={styles.imageSection}>
        {hasImage ? (
          <Image
            source={{
              uri: item.image?.startsWith('http')
                ? item.image
                : `https://hub.delivery-kpg.com${item.image}`,
            }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.image, styles.placeholderImage]}>
            <Icon name="food" size={28} color={colors.mutedDark} />
          </View>
        )}

        {quantity === 0 ? (
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAdd}
            activeOpacity={0.7}>
            <Text style={styles.addButtonText}>ADD</Text>
            <View style={styles.addPlus}>
              <Icon name="plus" size={12} color={colors.primary} />
            </View>
          </TouchableOpacity>
        ) : (
          <View style={styles.quantityContainer}>
            <TouchableOpacity
              onPress={handleDecrement}
              style={styles.quantityButton}
              activeOpacity={0.7}>
              <Icon name="minus" size={16} color={colors.textInverse} />
            </TouchableOpacity>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity
              onPress={handleIncrement}
              style={styles.quantityButton}
              activeOpacity={0.7}>
              <Icon name="plus" size={16} color={colors.textInverse} />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    gap: spacing.md,
  },
  info: {
    flex: 1,
  },
  vegRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  vegIndicator: {
    width: 16,
    height: 16,
    borderWidth: 1.5,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vegDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  newBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.xs,
  },
  newBadgeText: {
    fontSize: fontSizes.xs,
    fontWeight: '700',
    color: colors.secondary,
  },
  popularBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  popularText: {
    fontSize: fontSizes.xs,
    fontWeight: '600',
    color: colors.warning,
  },
  name: {
    fontSize: fontSizes.md,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
    lineHeight: 20,
  },
  description: {
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    lineHeight: 18,
    marginBottom: spacing.xs,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  price: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    color: colors.text,
  },
  oldPrice: {
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  imageSection: {
    alignItems: 'center',
    width: 100,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: borderRadius.md,
    backgroundColor: colors.skeleton,
  },
  placeholderImage: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.borderLight,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    marginTop: -spacing.md,
    gap: spacing.xs,
    elevation: 3,
    shadowColor: colors.secondary,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  addButtonText: {
    fontSize: fontSizes.sm,
    fontWeight: '700',
    color: colors.primary,
  },
  addPlus: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: colors.surface,
    borderRadius: 8,
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.sm,
    marginTop: -spacing.md,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: colors.secondary,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  quantityButton: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
  },
  quantityText: {
    fontSize: fontSizes.md,
    fontWeight: '700',
    color: colors.secondary,
    minWidth: 28,
    textAlign: 'center',
  },
});

export default React.memo(ItemCard);
