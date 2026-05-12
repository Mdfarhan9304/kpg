import React, {useState, useCallback, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  Platform,
} from 'react-native';
import MapView, {
  Region,
  UrlTile,
} from 'react-native-maps';
import {MaterialCommunityIcons as Icon} from '@expo/vector-icons';
import {useNavigation} from '@react-navigation/native';
import {useLocation} from '../hooks/useLocation';
import {useDebounce} from '../hooks/useDebounce';
import {reverseGeocode} from '../api/geocoding';
import {Coordinates} from '../types';
import {colors, spacing, fontSizes, borderRadius, shadows} from '../theme';
import {MAP_CONFIG, DEBOUNCE_MS} from '../utils/constants';


const GeolocationScreen: React.FC = () => {
  const navigation = useNavigation();
  const mapRef = useRef<MapView>(null);

  const {
    location,
    permissionStatus,
    isLoading: isLocationLoading,
    openSettings,
    getCurrentPosition,
  } = useLocation();

  const [mapCenter, setMapCenter] = useState<Coordinates>(location);
  const [address, setAddress] = useState<string>('');
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [geocodeError, setGeocodeError] = useState<string | null>(null);

  const debouncedCenter = useDebounce(mapCenter, DEBOUNCE_MS);

  useEffect(() => {
    const fetchAddress = async () => {
      if (!debouncedCenter.latitude || !debouncedCenter.longitude) return;

      setIsGeocoding(true);
      setGeocodeError(null);

      try {
        const result = await reverseGeocode(debouncedCenter);
        if (result?.display_name) {
          setAddress(result.display_name);
        } else {
          setAddress('Address not found');
        }
      } catch (err) {
        console.error('Reverse geocode error:', err);
        setGeocodeError('Could not fetch address');
        setAddress('');
      } finally {
        setIsGeocoding(false);
      }
    };

    fetchAddress();
  }, [debouncedCenter]);

  useEffect(() => {
    if (location && mapRef.current) {
      mapRef.current.animateToRegion(
        {
          ...location,
          ...MAP_CONFIG.DEFAULT_ZOOM_DELTA,
        },
        500,
      );
      setMapCenter(location);
    }
  }, [location]);

  const handleRegionChangeComplete = useCallback((region: Region) => {
    setMapCenter({
      latitude: region.latitude,
      longitude: region.longitude,
    });
  }, []);

  const handleCenterToUser = useCallback(() => {
    if (permissionStatus === 'denied') {
      openSettings();
      return;
    }
    getCurrentPosition();
  }, [permissionStatus, openSettings, getCurrentPosition]);

  const handleConfirmLocation = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [mapCenter, address, navigation]);

  if (permissionStatus === 'denied') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
        <View style={styles.permissionContainer}>
          <View style={styles.permissionIcon}>
            <Icon name="map-marker-off" size={64} color={colors.mutedDark} />
          </View>
          <Text style={styles.permissionTitle}>Location Access Needed</Text>
          <Text style={styles.permissionMessage}>
            We need your location permission to show your position on the map
            and find nearby restaurants.
          </Text>
          <TouchableOpacity
            style={styles.permissionButton}
            onPress={openSettings}
            activeOpacity={0.7}>
            <Icon name="cog" size={18} color={colors.secondary} />
            <Text style={styles.permissionButtonText}>Open Settings</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <MapView

        ref={mapRef}
        style={styles.map}
        initialRegion={{
          ...location,
          ...MAP_CONFIG.DEFAULT_ZOOM_DELTA,
        }}
        onRegionChangeComplete={handleRegionChangeComplete}
        showsUserLocation={permissionStatus === 'granted'}
        showsMyLocationButton={false}
        showsCompass={false}
        mapType="none">
        <UrlTile
          urlTemplate="https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}.png?api_key=92f0ccb2-3cc2-41cf-97f0-1038d343d7a7"
          maximumZ={20}
        />
      </MapView>

      <View style={styles.pinContainer} pointerEvents="none">
        <Icon name="map-marker" size={48} color={colors.primary} />
        <View style={styles.pinShadow} />
      </View>

      <TouchableOpacity
        style={styles.myLocationButton}
        onPress={handleCenterToUser}
        activeOpacity={0.7}>
        <Icon
          name="crosshairs-gps"
          size={22}
          color={
            permissionStatus === 'granted' ? colors.primary : colors.textMuted
          }
        />
      </TouchableOpacity>

      <View style={styles.addressCard}>
        <View style={styles.addressHeader}>
          <Icon name="map-marker" size={24} color={colors.primary} />
          <View style={styles.addressTextContainer}>
            <Text style={styles.addressLabel}>Delivery Location</Text>
            {isGeocoding ? (
              <View style={styles.geocodingRow}>
                <ActivityIndicator size="small" color={colors.primary} />
                <Text style={styles.geocodingText}>Finding address...</Text>
              </View>
            ) : geocodeError ? (
              <Text style={styles.errorText}>{geocodeError}</Text>
            ) : (
              <Text style={styles.addressText} numberOfLines={2}>
                {address || 'Move the map to select a location'}
              </Text>
            )}
          </View>
        </View>

   
        <Text style={styles.coordinates}>
          {mapCenter.latitude.toFixed(6)}, {mapCenter.longitude.toFixed(6)}
        </Text>

        <TouchableOpacity
          style={[
            styles.confirmButton,
            (!address || isGeocoding) && styles.confirmButtonDisabled,
          ]}
          onPress={handleConfirmLocation}
          disabled={!address || isGeocoding}
          activeOpacity={0.7}>
          <Text style={styles.confirmButtonText}>Confirm Location</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  map: {
    flex: 1,
  },
  pinContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -24,
    marginTop: -48,
    alignItems: 'center',
  },
  pinShadow: {
    width: 8,
    height: 4,
    borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.2)',
    marginTop: -4,
  },
  myLocationButton: {
    position: 'absolute',
    right: spacing.lg,
    top: spacing.huge + spacing.xl,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.lg,
  },
  addressCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    borderTopLeftRadius: borderRadius.xxl,
    borderTopRightRadius: borderRadius.xxl,
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
    ...shadows.xl,
  },
  addressHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  addressTextContainer: {
    flex: 1,
  },
  addressLabel: {
    fontSize: fontSizes.sm,
    fontWeight: '600',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
  },
  addressText: {
    fontSize: fontSizes.md,
    fontWeight: '500',
    color: colors.text,
    lineHeight: 22,
  },
  geocodingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  geocodingText: {
    fontSize: fontSizes.md,
    color: colors.textMuted,
  },
  errorText: {
    fontSize: fontSizes.md,
    color: colors.error,
  },
  coordinates: {
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    marginBottom: spacing.lg,
    marginLeft: spacing.xxxl + spacing.sm,
  },
  confirmButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
  },
  confirmButtonDisabled: {
    backgroundColor: colors.muted,
  },
  confirmButtonText: {
    fontSize: fontSizes.lg,
    fontWeight: '700',
    color: colors.secondary,
  },
  // Permission denied view
  permissionContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxxl,
  },
  permissionIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xxl,
  },
  permissionTitle: {
    fontSize: fontSizes.h2,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  permissionMessage: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: spacing.xxl,
  },
  permissionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.xl,
    gap: spacing.sm,
  },
  permissionButtonText: {
    fontSize: fontSizes.lg,
    fontWeight: '600',
    color: colors.secondary,
  },
});

export default GeolocationScreen;
