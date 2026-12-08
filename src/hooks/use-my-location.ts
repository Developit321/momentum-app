import * as Location from 'expo-location';
import { useCallback, useEffect, useState } from 'react';
import { Alert, Linking } from 'react-native';

export type Coord = { latitude: number; longitude: number };
export type LocationState = 'checking' | 'granted' | 'denied';

/**
 * The phone's live position while the screen is open (foreground only).
 * Asks for "While Using the App" permission the first time; if the person
 * says no, `coords` stays null and screens fall back to their defaults.
 */
export function useMyLocation() {
  const [status, setStatus] = useState<LocationState>('checking');
  const [coords, setCoords] = useState<Coord | null>(null);

  useEffect(() => {
    if (status !== 'granted') return;
    let sub: Location.LocationSubscription | null = null;
    let cancelled = false;

    // Show the last known fix straight away, then keep it fresh.
    Location.getLastKnownPositionAsync()
      .then((last) => {
        if (last && !cancelled) setCoords(pick(last));
      })
      .catch(() => {});
    Location.watchPositionAsync({ accuracy: Location.Accuracy.Balanced, distanceInterval: 25 }, (loc) => setCoords(pick(loc)))
      .then((s) => {
        if (cancelled) s.remove();
        else sub = s;
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      sub?.remove();
    };
  }, [status]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      let perm = await Location.getForegroundPermissionsAsync();
      if (perm.status === Location.PermissionStatus.UNDETERMINED) perm = await Location.requestForegroundPermissionsAsync();
      if (!cancelled) setStatus(perm.granted ? 'granted' : 'denied');
    })().catch(() => {
      if (!cancelled) setStatus('denied');
    });
    return () => {
      cancelled = true;
    };
  }, []);

  /** Ask again (e.g. from a "locate me" button). iOS only shows the prompt once, so after that we point to Settings. */
  const request = useCallback(async () => {
    const perm = await Location.requestForegroundPermissionsAsync();
    if (perm.granted) {
      setStatus('granted');
      return true;
    }
    setStatus('denied');
    if (!perm.canAskAgain) {
      Alert.alert('Location is off', 'Turn on location for Momentum in Settings to see yourself on the map and how far each club is.', [
        { text: 'Not now', style: 'cancel' },
        { text: 'Open Settings', onPress: () => Linking.openSettings() },
      ]);
    }
    return false;
  }, []);

  return { coords, status, request };
}

const pick = (l: Location.LocationObject): Coord => ({ latitude: l.coords.latitude, longitude: l.coords.longitude });

/** Straight-line distance in km (haversine). */
export function distanceKm(a: Coord, b: Coord) {
  const R = 6371;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** "350 m", "1.4 km", "12 km", "1,402 km". */
export function formatDistance(km: number) {
  if (km < 1) return `${Math.max(10, Math.round((km * 1000) / 10) * 10)} m`;
  if (km < 10) return `${km.toFixed(1)} km`;
  return `${Math.round(km).toLocaleString('en-ZA')} km`;
}
