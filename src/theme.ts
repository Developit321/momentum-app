import { StyleSheet } from 'react-native';

/**
 * Strict black and white. Pure black canvas, neutral greys (no blue tint,
 * unlike Apple's stock greys) and white as the only accent. No colour
 * anywhere, including destructive actions. Type is the system font.
 */
export const C = {
  bg: '#000000',
  /** Grouped panels and cards. */
  surface: '#1A1A1A',
  /** Chips, secondary buttons, pressed rows. */
  fill: '#2A2A2A',
  /** Selected segment in a segmented control. */
  thumb: '#555555',
  text: '#FFFFFF',
  secondary: 'rgba(255,255,255,0.6)',
  tertiary: 'rgba(255,255,255,0.3)',
  separator: 'rgba(255,255,255,0.14)',
  /** Destructive actions stay monochrome; they rely on wording and an alert. */
  destructive: '#FFFFFF',
} as const;

export const R = { sm: 10, md: 12, lg: 20, xl: 26 } as const;

/** Spread into rounded styles so iOS draws Apple's continuous corners. */
export const curve = { borderCurve: 'continuous' } as const;

export const hairline = StyleSheet.hairlineWidth;

/** iOS text styles (dark mode). */
export const T = StyleSheet.create({
  largeTitle: { fontSize: 34, fontWeight: '700', color: C.text, letterSpacing: 0.4 },
  title1: { fontSize: 28, fontWeight: '700', color: C.text, letterSpacing: 0.3 },
  title2: { fontSize: 22, fontWeight: '700', color: C.text },
  title3: { fontSize: 20, fontWeight: '600', color: C.text },
  headline: { fontSize: 17, fontWeight: '600', color: C.text },
  body: { fontSize: 17, color: C.text },
  callout: { fontSize: 16, color: C.text },
  subhead: { fontSize: 15, color: C.secondary },
  footnote: { fontSize: 13, color: C.secondary },
  caption: { fontSize: 12, color: C.secondary },
});
