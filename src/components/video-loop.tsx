import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

/** Where the light sits, so neighbouring clubs in the feed don't look identical. */
const variants = {
  a: {
    wide: 'radial-gradient(ellipse farthest-side at 50% 22%, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0) 100%)',
    core: 'radial-gradient(ellipse farthest-side at 42% 62%, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 35%, rgba(255,255,255,0) 60%)',
  },
  b: {
    wide: 'radial-gradient(ellipse farthest-side at 22% 30%, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.09) 40%, rgba(255,255,255,0) 100%)',
    core: 'radial-gradient(ellipse farthest-side at 70% 58%, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 35%, rgba(255,255,255,0) 60%)',
  },
  c: {
    wide: 'radial-gradient(ellipse farthest-side at 50% 45%, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.05) 40%, rgba(255,255,255,0) 100%)',
    core: 'radial-gradient(ellipse farthest-side at 50% 45%, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 60%)',
  },
} as const;

export type GlowVariant = keyof typeof variants;

/**
 * Stand-in for a club's looping video: soft white light that slowly drifts
 * and breathes. Drawn with React Native's native radial gradients.
 */
export function VideoLoop({ style, variant = 'a' }: { style?: StyleProp<ViewStyle>; variant?: GlowVariant }) {
  const [t] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(t, { toValue: 1, duration: 7000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(t, { toValue: 0, duration: 7000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [t]);
  const transform = [
    { translateX: t.interpolate({ inputRange: [0, 1], outputRange: [-16, 18] }) },
    { translateY: t.interpolate({ inputRange: [0, 1], outputRange: [10, -14] }) },
    { scale: t.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] }) },
  ];
  const v = variants[variant];
  return (
    <Animated.View pointerEvents="none" style={[styles.loop, style, { transform }]}>
      <View style={[styles.fill, { backgroundImage: v.wide }]} />
      <View style={[styles.fill, { backgroundImage: v.core }]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  loop: { position: 'absolute', top: -40, left: -40, right: -40, height: '80%' },
  fill: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
});
