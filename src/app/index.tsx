import { router } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import { Animated, Easing, Image, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { success } from '@/components/haptics';
import { nativeDriver } from '@/components/motion';
import { C } from '@/theme';

const LOGO_RATIO = 869 / 489;

const loop = (v: Animated.Value, duration: number) =>
  Animated.loop(
    Animated.sequence([
      Animated.timing(v, { toValue: 1, duration, easing: Easing.inOut(Easing.sin), useNativeDriver: nativeDriver }),
      Animated.timing(v, { toValue: 0, duration, easing: Easing.inOut(Easing.sin), useNativeDriver: nativeDriver }),
    ]),
  );

/**
 * Welcome, built in layers (back to front):
 *  1. RLC pull-up footage, fading up from black with a slow push-in
 *  2. shade: an even dim plus heavier top and bottom fades
 *  3. a soft light that breathes behind the mark
 *  4. the hand-drawn mark and MOMENTUM, floating gently
 *  5. the "Start moving" button
 */
export default function Welcome() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const logoW = Math.min(width * 0.62, 300);

  const player = useVideoPlayer(require('@/assets/videos/welcome.mp4'), (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });

  const [film] = useState(() => new Animated.Value(0)); // fade up from black
  const [push] = useState(() => new Animated.Value(0)); // slow push-in
  const [breathe] = useState(() => new Animated.Value(0)); // light behind the mark
  const [float] = useState(() => new Animated.Value(0)); // mark drifts
  const [mark] = useState(() => new Animated.Value(0));
  const [name] = useState(() => new Animated.Value(0));
  const [cta] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const ease = Easing.out(Easing.cubic);
    Animated.timing(film, { toValue: 1, duration: 1400, easing: Easing.out(Easing.quad), useNativeDriver: nativeDriver }).start();
    Animated.stagger(200, [
      Animated.delay(350),
      Animated.timing(mark, { toValue: 1, duration: 1000, easing: ease, useNativeDriver: nativeDriver }),
      Animated.timing(name, { toValue: 1, duration: 800, easing: ease, useNativeDriver: nativeDriver }),
      Animated.timing(cta, { toValue: 1, duration: 800, easing: ease, useNativeDriver: nativeDriver }),
    ]).start();
    const loops = [loop(push, 9000), loop(breathe, 3200), loop(float, 2600)];
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, [film, push, breathe, float, mark, name, cta]);

  const rise = (v: Animated.Value, by: number) => ({ opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [by, 0] }) }] });

  return (
    <View style={styles.root}>
      {/* 1. Footage */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: film, transform: [{ scale: push.interpolate({ inputRange: [0, 1], outputRange: [1.04, 1.14] }) }] }]}>
        <VideoView player={player} style={StyleSheet.absoluteFill} contentFit="cover" nativeControls={false} allowsPictureInPicture={false} />
      </Animated.View>

      {/* 2. Shade */}
      <View pointerEvents="none" style={styles.dim} />
      <View pointerEvents="none" style={styles.shade} />

      {/* 3. Light behind the mark */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.light,
          {
            opacity: breathe.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1] }),
            transform: [{ scale: breathe.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1.08] }) }],
          },
        ]}
      />

      {/* 4. Mark and name */}
      <View style={styles.center} pointerEvents="none">
        <Animated.View style={[rise(mark, 22), { transform: [{ translateY: mark.interpolate({ inputRange: [0, 1], outputRange: [22, 0] }) }, { translateY: float.interpolate({ inputRange: [0, 1], outputRange: [-4, 4] }) }] }]}>
          <Image source={require('@/assets/images/logo-mark.png')} style={{ width: logoW, height: logoW / LOGO_RATIO }} resizeMode="contain" accessibilityLabel="Momentum" />
        </Animated.View>
        <Animated.Text style={[styles.name, rise(name, 10)]}>MOMENTUM</Animated.Text>
      </View>

      {/* 5. Way in */}
      <Animated.View style={[styles.bottom, { paddingBottom: Math.max(insets.bottom, 16) + 12 }, rise(cta, 18)]}>
        <Text style={styles.caption}>RUN CLUBS · GYMS</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            success();
            router.replace('/explore');
          }}
          style={({ pressed }) => [styles.button, { opacity: pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }]}>
          <Text style={styles.buttonText}>Start moving</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const fill = { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 } as const;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  dim: { ...fill, backgroundColor: 'rgba(0,0,0,0.42)' },
  shade: { ...fill, backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.92) 100%)' },
  light: { ...fill, backgroundImage: 'radial-gradient(ellipse farthest-side at 50% 46%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.05) 35%, rgba(255,255,255,0) 60%)' },
  center: { ...fill, alignItems: 'center', justifyContent: 'center', gap: 28 },
  name: { fontSize: 15, fontWeight: '600', color: C.text, letterSpacing: 7 },
  bottom: { position: 'absolute', left: 24, right: 24, bottom: 0, gap: 14, alignItems: 'center' },
  caption: { fontSize: 11, fontWeight: '600', color: C.secondary, letterSpacing: 2.4, textAlign: 'center' },
  button: {
    height: 44,
    paddingHorizontal: 26,
    borderRadius: 22,
    backgroundColor: C.text,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FFFFFF',
    shadowOpacity: 0.3,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 0 },
  },
  buttonText: { fontSize: 15, fontWeight: '600', color: '#000' },
});
