import { Stack } from 'expo-router';

import { C } from '@/theme';

export default function TodayStack() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.bg } }}>
      <Stack.Screen name="index" options={{ title: 'Today' }} />
    </Stack>
  );
}
