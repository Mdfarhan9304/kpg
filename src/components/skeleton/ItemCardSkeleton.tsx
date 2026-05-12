import React from 'react';
import {View, StyleSheet} from 'react-native';
import Skeleton from './Skeleton';
import {colors, spacing, borderRadius} from '../../theme';

const ItemCardSkeleton: React.FC = () => {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Skeleton width="80%" height={16} />
        <Skeleton width="40%" height={14} style={{marginTop: spacing.sm}} />
        <Skeleton width="30%" height={16} style={{marginTop: spacing.sm}} />
      </View>
      <Skeleton
        width={80}
        height={80}
        borderRadiusValue={borderRadius.md}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    gap: spacing.md,
  },
  info: {
    flex: 1,
  },
});

export default React.memo(ItemCardSkeleton);
