import React from 'react';
import {View, StyleSheet} from 'react-native';
import Skeleton from './Skeleton';
import {colors, spacing, borderRadius, shadows} from '../../theme';

const RestaurantCardSkeleton: React.FC = () => {
  return (
    <View style={styles.card}>
      <Skeleton
        width="100%"
        height={160}
        borderRadiusValue={borderRadius.md}
      />

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Skeleton
            width={44}
            height={44}
            borderRadiusValue={borderRadius.round}
          />
          <View style={styles.headerText}>
            <Skeleton width="70%" height={18} />
            <Skeleton
              width="50%"
              height={14}
              style={{marginTop: spacing.xs}}
            />
          </View>
        </View>

        <View style={styles.badgesRow}>
          <Skeleton width={60} height={24} borderRadiusValue={borderRadius.xl} />
          <Skeleton width={80} height={24} borderRadiusValue={borderRadius.xl} />
          <Skeleton width={60} height={24} borderRadiusValue={borderRadius.xl} />
        </View>
      </View>
    </View>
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
  content: {
    padding: spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  headerText: {
    flex: 1,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
});

export default React.memo(RestaurantCardSkeleton);
