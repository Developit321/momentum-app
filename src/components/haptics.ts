import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

/** Light iOS-style feedback. No-ops on web. */
export const tap = () => {
  if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
};

export const select = () => {
  if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
};

export const success = () => {
  if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
};
