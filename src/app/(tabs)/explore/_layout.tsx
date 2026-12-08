import { Stack } from 'expo-router';

import { largeTitleStack } from '@/components/stack-options';

/** Deep links into a club still get the map to go back to. */
export const unstable_settings = { initialRouteName: 'index' };

export default function ExploreStack() {
  return (
    <Stack screenOptions={largeTitleStack}>
      <Stack.Screen name="index" options={{ title: 'Explore', headerShown: false }} />
      <Stack.Screen name="[id]" options={{ headerShown: false }} />
      <Stack.Screen name="runs" options={{ headerLargeTitle: false, title: 'Upcoming events' }} />
    </Stack>
  );
}
