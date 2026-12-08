import { SymbolView, type SFSymbol, type AndroidSymbol } from 'expo-symbols';

import { C } from '@/theme';

export type IconName = { ios: SFSymbol; android: AndroidSymbol };

/** SF Symbols on iOS, Material Symbols on Android. */
export const I = {
  run: { ios: 'figure.run', android: 'directions_run' },
  gym: { ios: 'dumbbell.fill', android: 'fitness_center' },
  check: { ios: 'checkmark', android: 'check' },
  chevron: { ios: 'chevron.right', android: 'chevron_right' },
  star: { ios: 'star.fill', android: 'star' },
  pin: { ios: 'mappin.and.ellipse', android: 'location_on' },
  clock: { ios: 'clock', android: 'schedule' },
  qr: { ios: 'qrcode', android: 'qr_code_2' },
  ticket: { ios: 'ticket', android: 'confirmation_number' },
  calendar: { ios: 'calendar.badge.plus', android: 'event_available' },
  bolt: { ios: 'bolt.fill', android: 'bolt' },
  close: { ios: 'xmark', android: 'close' },
} as const satisfies Record<string, IconName>;

export function Icon({ name, size = 20, color = C.text, weight }: { name: IconName; size?: number; color?: string; weight?: 'regular' | 'medium' | 'semibold' | 'bold' }) {
  return <SymbolView name={name} size={size} tintColor={color} weight={weight} resizeMode="scaleAspectFit" />;
}
