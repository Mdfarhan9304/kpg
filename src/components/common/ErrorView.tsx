import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {MaterialCommunityIcons as Icon} from '@expo/vector-icons';
import {colors, spacing, fontSizes, borderRadius} from '../../theme';

type IconName = React.ComponentProps<typeof Icon>['name'];

interface ErrorViewProps {
  message?: string;
  onRetry?: () => void;
  isRetrying?: boolean;
  icon?: IconName;
  fullScreen?: boolean;
}

const ErrorView: React.FC<ErrorViewProps> = ({
  message = 'Something went wrong',
  onRetry,
  isRetrying = false,
  icon = 'alert-circle-outline',
  fullScreen = true,
}) => {
  return (
    <View style={[styles.container, fullScreen && styles.fullScreen]}>
      <View style={styles.iconContainer}>
        <Icon name={icon} size={64} color={colors.mutedDark} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>Oops!</Text>
        <Text style={styles.message}>{message}</Text>
      </View>
      {onRetry && (
        <TouchableOpacity
          style={styles.retryButton}
          onPress={onRetry}
          disabled={isRetrying}
          activeOpacity={0.7}>
          {isRetrying ? (
            <ActivityIndicator size="small" color={colors.secondary} />
          ) : (
            <>
              <Icon name="refresh" size={18} color={colors.secondary} />
              <Text style={styles.retryText}>Try Again</Text>
            </>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxxl,
  },
  fullScreen: {
    flex: 1,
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
  textContainer: {
    alignItems: 'center',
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
    paddingHorizontal: spacing.xl,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.xl,
    gap: spacing.sm,
  },
  retryText: {
    fontSize: fontSizes.lg,
    fontWeight: '600',
    color: colors.secondary,
  },
});

export default React.memo(ErrorView);
