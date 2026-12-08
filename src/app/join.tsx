import { router, Stack } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { success } from '@/components/haptics';
import { BottomBar, Button, Group, Row, Screen, Section, Segmented } from '@/components/ui';
import { formatRand, tierPrice, tiers, type Billing } from '@/data/mock';
import { useStore } from '@/store/app-store';
import { C, T } from '@/theme';

/** Membership picker, presented as a native modal sheet. */
export default function Join() {
  const { dispatch } = useStore();
  const [billing, setBilling] = useState<Billing>('monthly');
  const [selected, setSelected] = useState('member');
  const tier = tiers.find((t) => t.id === selected)!;
  const yearly = billing === 'annual' && tier.annual > 0 ? ` · ${formatRand(tier.annual * 12)} billed yearly` : '';

  const join = () => {
    success();
    dispatch({ type: 'join', tierId: tier.id, billing });
    router.back();
    router.navigate('/passport');
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Running Late Club',
          headerStyle: { backgroundColor: C.bg },
          headerTintColor: C.text,
          headerShadowVisible: false,
          headerLeft: () => (
            <Pressable accessibilityRole="button" onPress={() => router.back()} hitSlop={10}>
              <Text style={T.body}>Cancel</Text>
            </Pressable>
          ),
        }}
      />
      <Screen contentInsetAdjustmentBehavior="never" contentContainerStyle={{ paddingTop: 16 }}>
        <View style={{ gap: 6, paddingHorizontal: 4 }}>
          <Text style={T.largeTitle}>Find your pace</Text>
          <Text style={T.subhead}>Pick a membership. Change or cancel anytime.</Text>
        </View>

        <Segmented
          value={billing}
          onChange={setBilling}
          options={[
            { value: 'monthly', label: 'Monthly' },
            { value: 'annual', label: 'Annual' },
          ]}
        />

        <Section footer="Tiers and prices set by RLC's founders. Sample data, no payment is taken.">
          <Group>
            {tiers.map((t) => (
              <Row key={t.id} accessibilityRole="radio" title={t.name} subtitle={t.description} value={tierPrice(t, billing)} checked={t.id === selected} onPress={() => setSelected(t.id)} />
            ))}
          </Group>
        </Section>
      </Screen>
      <BottomBar safe>
        <Text style={[T.footnote, { textAlign: 'center', marginBottom: 10 }]}>
          {tier.name} · {tierPrice(tier, billing)}
          {yearly}
        </Text>
        <Button label={`Join as ${tier.name}`} onPress={join} />
      </BottomBar>
    </View>
  );
}
