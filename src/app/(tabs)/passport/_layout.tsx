import { Stack } from 'expo-router';

import { largeTitleStack } from '@/components/stack-options';

export default function PassportStack() {
  return (
    <Stack screenOptions={largeTitleStack}>
      <Stack.Screen name="index" options={{ title: 'My Passport' }} />
    </Stack>
  );
}
