import { useState, type ReactNode } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';

import { C } from '@/theme';

export const nativeDriver = Platform.OS !== 'web';

/**
 * Fades, lifts and settles its children as they scroll into view.
 * Must be a direct child of the Animated.ScrollView's content so its
 * measured y is the position within the scroll content.
 */
export function Reveal({ scrollY, viewport, children }: { scrollY: Animated.Value; viewport: number; children: ReactNode }) {
  const [y, setY] = useState<number | null>(null);
  const start = (y ?? 0) - viewport + 20;
  const opacity = y === null ? 1 : scrollY.interpolate({ inputRange: [start, start + 180], outputRange: [0, 1], extrapolate: 'clamp' });
  const translateY = y === null ? 0 : scrollY.interpolate({ inputRange: [start, start + 220], outputRange: [48, 0], extrapolate: 'clamp' });
  const scale = y === null ? 1 : scrollY.interpolate({ inputRange: [start, start + 220], outputRange: [0.96, 1], extrapolate: 'clamp' });
  return (
    <Animated.View onLayout={(e) => setY(e.nativeEvent.layout.y)} style={{ opacity, transform: [{ translateY }, { scale }] }}>
      {children}
    </Animated.View>
  );
}

/** Big thin uppercase section heading with a letter-spaced eyebrow. */
export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionEyebrow}>{eyebrow}</Text>
      <Text style={styles.sectionHeading}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { paddingHorizontal: 24, paddingTop: 56, paddingBottom: 18, gap: 4 },
  sectionEyebrow: { fontSize: 13, fontWeight: '500', color: C.secondary, letterSpacing: 2.4 },
  sectionHeading: { fontSize: 40, lineHeight: 44, fontWeight: '300', color: C.text, letterSpacing: -0.8, textTransform: 'uppercase' },
});
