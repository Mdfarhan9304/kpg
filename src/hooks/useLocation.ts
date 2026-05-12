import {useEffect, useState} from 'react';
import {Alert, Linking} from 'react-native';
import * as Location from 'expo-location';
import {Coordinates} from '../types';
import {DEFAULT_LOCATION} from '../utils/constants';

type PermissionStatus = 'granted' | 'denied' | 'unavailable' | 'pending';

export function useLocation() {
  const [location, setLocation] = useState<Coordinates>(DEFAULT_LOCATION);
  const [permissionStatus, setPermissionStatus] =
    useState<PermissionStatus>('pending');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const requestPermission = async (): Promise<boolean> => {
    try {
      const {status} = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        setPermissionStatus('granted');
        return true;
      }
      setPermissionStatus('denied');
      return false;
    } catch (err) {
      console.error('Permission request failed:', err);
      setPermissionStatus('unavailable');
      return false;
    }
  };

  const getCurrentPosition = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
    } catch (err) {
      console.error('Geolocation error:', err);
      setError(err instanceof Error ? err.message : 'Failed to get location');
      setLocation(DEFAULT_LOCATION);
    } finally {
      setIsLoading(false);
    }
  };

  const openSettings = () => {
    Alert.alert(
      'Location Permission Required',
      'Please enable location permission in your device settings to use this feature.',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Open Settings',
          onPress: () => Linking.openSettings(),
        },
      ],
    );
  };

  useEffect(() => {
    const init = async () => {
      const granted = await requestPermission();
      if (granted) {
        await getCurrentPosition();
      } else {
        setIsLoading(false);
      }
    };
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    location,
    permissionStatus,
    isLoading,
    error,
    requestPermission,
    getCurrentPosition,
    openSettings,
  };
}
