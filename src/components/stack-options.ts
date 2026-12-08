import type { ComponentProps } from 'react';
import type { Stack } from 'expo-router';

import { C } from '@/theme';

type Options = NonNullable<ComponentProps<typeof Stack>['screenOptions']>;

/** Native header with a large title that collapses on scroll, in black. */
export const largeTitleStack: Options = {
  headerLargeTitle: true,
  headerShadowVisible: false,
  headerLargeTitleShadowVisible: false,
  headerStyle: { backgroundColor: C.bg },
  headerLargeStyle: { backgroundColor: C.bg },
  headerTintColor: C.text,
  headerTitleStyle: { color: C.text },
  headerLargeTitleStyle: { color: C.text },
  headerBackButtonDisplayMode: 'minimal',
  contentStyle: { backgroundColor: C.bg },
};
