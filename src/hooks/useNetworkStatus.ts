import {useEffect, useRef, useState} from 'react';
import {AppState, AppStateStatus} from 'react-native';
import NetInfo, {NetInfoState} from '@react-native-community/netinfo';
import {NetworkStatus} from '../types';

export function useNetworkStatus() {
  const [status, setStatus] = useState<NetworkStatus>('unknown');
  const [isConnected, setIsConnected] = useState(true);
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      const connected = state.isConnected ?? false;
      setIsConnected(connected);
      
      setStatus(connected ? 'online' : 'offline');
    });

    const appStateSubscription = AppState.addEventListener(
      'change',
      (nextAppState: AppStateStatus) => {
        if (
          appState.current.match(/inactive|background/) &&
          nextAppState === 'active'
        ) {
          NetInfo.fetch().then((state) => {
            const connected = state.isConnected ?? false;
            setIsConnected(connected);
            setStatus(connected ? 'online' : 'offline');
          });
        }
        appState.current = nextAppState;
      },
    );

    return () => {
      unsubscribe();
      appStateSubscription.remove();
    };
  }, []);

  return {status, isConnected};
}
