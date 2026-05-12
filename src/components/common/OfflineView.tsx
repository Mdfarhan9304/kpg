import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import {colors, spacing, fontSizes, borderRadius} from '../../theme';

/**
 * Offline banner shown when the device has no network connection.
 * Can be rendered as a persistent banner at the top of screens.
 */
const OfflineView: React.FC<{fullScreen?: boolean}> = ({
  fullScreen = false,
}) => {
  if (fullScreen) {
    return (
      <View style={styles.fullScreenContainer}>
        <View style={styles.iconContainer}>
          <Icon name="wifi-off" size={64} color={colors.mutedDark} />
        </View>
        <Text style={styles.title}>No Internet Connection</Text>
        <Text style={styles.message}>
          Please check your connection and try again.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.banner}>
      <Icon name="wifi-off" size={16} color={colors.textInverse} />
      <Text style={styles.bannerText}>
        You're offline. Some features may be unavailable.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  fullScreenContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxxl,
    backgroundColor: colors.background,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xxl,
  },
  title: {
    fontSize: fontSizes.h2,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  message: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.error,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    margin: spacing.lg,
    gap: spacing.sm,
  },
  bannerText: {
    color: colors.textInverse,
    fontSize: fontSizes.sm,
    fontWeight: '500',
    flex: 1,
  },
});

export default React.memo(OfflineView);
