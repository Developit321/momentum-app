import { NativeTabs } from 'expo-router/native-tabs';

import { C } from '@/theme';

/** Real platform tab bar (UITabBar on iOS, Material bottom nav on Android). */
export default function TabsLayout() {
  return (
    <NativeTabs tintColor={C.text} iconColor={{ default: C.secondary, selected: C.text }} labelStyle={{ default: { color: C.secondary }, selected: { color: C.text } }}>
      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'map', selected: 'map.fill' }} md="map" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="today">
        <NativeTabs.Trigger.Label>Today</NativeTabs.Trigger.Label>
        {/* Momentum "M" (no SF Symbol exists for it); tinted like the system icons. */}
        <NativeTabs.Trigger.Icon src={require('@/assets/images/tab-today.png')} renderingMode="template" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="passport">
        <NativeTabs.Trigger.Label>My Passport</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'book.closed', selected: 'book.closed.fill' }} md="menu_book" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
