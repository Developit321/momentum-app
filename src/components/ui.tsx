import { Children, Fragment, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type ScrollViewProps, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { select, tap } from '@/components/haptics';
import { Icon, I, type IconName } from '@/components/icon';
import { week } from '@/data/mock';
import { C, curve, hairline, R, T } from '@/theme';

/* ---------- Layout ---------- */

/** Scroll view that cooperates with native large-title headers. */
export function Screen({ children, contentContainerStyle, bottomInset = 0, ...rest }: ScrollViewProps & { bottomInset?: number }) {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: C.bg }}
      contentContainerStyle={[{ paddingHorizontal: 16, paddingTop: 4, paddingBottom: 32 + bottomInset, gap: 24 }, contentContainerStyle]}
      {...rest}>
      {children}
    </ScrollView>
  );
}

/** Sticky call-to-action pinned above the tab bar / home indicator. */
export function BottomBar({ children, safe }: { children: ReactNode; safe?: boolean }) {
  const insets = useSafeAreaInsets();
  return <View style={[styles.bottomBar, { paddingBottom: safe ? Math.max(insets.bottom, 12) : 12 }]}>{children}</View>;
}

/* ---------- Buttons ---------- */

type Tone = 'primary' | 'secondary' | 'plain';

/** White capsule (primary), grey capsule (secondary) or text-only (plain). */
export function Button({ label, onPress, tone = 'primary', small, disabled, style, icon }: { label: string; onPress?: () => void; tone?: Tone; small?: boolean; disabled?: boolean; style?: StyleProp<ViewStyle>; icon?: IconName }) {
  const bg = tone === 'primary' ? C.text : tone === 'secondary' ? C.fill : 'transparent';
  const color = tone === 'primary' ? '#000' : C.text;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={() => {
        tap();
        onPress?.();
      }}
      style={({ pressed }) => [
        small ? styles.btnSmall : styles.btn,
        { backgroundColor: bg, opacity: disabled ? 0.35 : pressed ? 0.75 : 1 },
        tone === 'plain' && { paddingHorizontal: 0 },
        style,
      ]}>
      {icon ? <Icon name={icon} size={small ? 14 : 17} color={color} weight="semibold" /> : null}
      <Text style={[small ? styles.btnSmallText : styles.btnText, { color }]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

/* ---------- Grouped lists ---------- */

export function Section({ title, footer, children, action }: { title?: string; footer?: string; children: ReactNode; action?: ReactNode }) {
  return (
    <View>
      {(title || action) && (
        <View style={styles.sectionHead}>
          {title ? <Text style={styles.sectionTitle}>{title}</Text> : <View />}
          {action}
        </View>
      )}
      {children}
      {footer ? <Text style={styles.sectionFooter}>{footer}</Text> : null}
    </View>
  );
}

/** iOS inset-grouped container with hairline dividers between rows. */
export function Group({ children, inset = 16, style }: { children: ReactNode; inset?: number; style?: StyleProp<ViewStyle> }) {
  const items = Children.toArray(children).filter(Boolean);
  return (
    <View style={[styles.group, style]}>
      {items.map((child, i) => (
        <Fragment key={i}>
          {i > 0 && <View style={{ height: hairline, backgroundColor: C.separator, marginLeft: inset }} />}
          {child}
        </Fragment>
      ))}
    </View>
  );
}

type RowProps = {
  title: string;
  subtitle?: string;
  value?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  chevron?: boolean;
  checked?: boolean;
  onPress?: () => void;
  accessibilityRole?: 'button' | 'radio' | 'link';
};

/** Standard list row: optional leading view, title/subtitle, value, accessory. */
export function Row({ title, subtitle, value, leading, trailing, chevron, checked, onPress, accessibilityRole }: RowProps) {
  const body = (
    <>
      {leading}
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={T.body} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? <Text style={T.footnote}>{subtitle}</Text> : null}
      </View>
      {value ? <Text style={[T.body, { color: C.secondary }]}>{value}</Text> : null}
      {trailing}
      {checked !== undefined && <View style={{ width: 22, alignItems: 'flex-end' }}>{checked && <Icon name={I.check} size={17} weight="semibold" />}</View>}
      {chevron && <Icon name={I.chevron} size={13} color={C.tertiary} weight="semibold" />}
    </>
  );
  if (!onPress) return <View style={styles.row}>{body}</View>;
  return (
    <Pressable
      accessibilityRole={accessibilityRole ?? 'button'}
      accessibilityState={checked !== undefined ? { checked } : undefined}
      onPress={() => {
        if (checked !== undefined) select();
        onPress();
      }}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: C.fill }]}>
      {body}
    </Pressable>
  );
}

/** Rounded square tile with an icon, like iOS Settings. */
export function IconTile({ name, size = 30, inverted }: { name: IconName; size?: number; inverted?: boolean }) {
  return (
    <View style={[styles.tile, { width: size, height: size, borderRadius: size * 0.24, backgroundColor: inverted ? C.text : C.fill }]}>
      <Icon name={name} size={size * 0.52} color={inverted ? '#000' : C.text} />
    </View>
  );
}

/* ---------- Controls ---------- */

/** iOS segmented control in greys. */
export function Segmented<T extends string>({ options, value, onChange }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <View style={styles.segment}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => {
              if (!on) select();
              onChange(o.value);
            }}
            style={[styles.segmentItem, on && styles.segmentOn]}>
            <Text style={[styles.segmentText, !on && { fontWeight: '500' }]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** The 7-day "Upcoming events" calendar: filled tiles, selected day in white. */
export function WeekStrip({ value, onChange, marked }: { value: number; onChange: (i: number) => void; marked?: (i: number) => boolean }) {
  return (
    <View style={styles.week}>
      {week.map((d, i) => {
        const on = i === value;
        const dot = marked?.(i);
        return (
          <Pressable
            key={d.key}
            accessibilityRole="tab"
            accessibilityLabel={`${d.name} ${d.date}`}
            accessibilityState={{ selected: on }}
            onPress={() => {
              if (!on) select();
              onChange(i);
            }}
            style={({ pressed }) => [styles.day, on && styles.dayOn, pressed && !on && { backgroundColor: C.fill }]}>
            <Text style={[styles.dayName, on && { color: 'rgba(0,0,0,0.55)' }]}>{d.short.toUpperCase()}</Text>
            <Text style={[styles.dayNum, on && { color: '#000' }]}>{d.date}</Text>
            <View style={[styles.dayDot, { backgroundColor: dot ? (on ? '#000' : C.text) : 'transparent' }]} />
          </Pressable>
        );
      })}
    </View>
  );
}

export function Chip({ label }: { label: string }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomBar: { paddingHorizontal: 16, paddingTop: 10, backgroundColor: C.bg },
  btn: { height: 52, borderRadius: 26, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 22 },
  btnText: { fontSize: 17, fontWeight: '600' },
  btnSmall: { height: 32, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, paddingHorizontal: 14 },
  btnSmallText: { fontSize: 15, fontWeight: '600' },
  sectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', paddingHorizontal: 16, paddingBottom: 7 },
  sectionTitle: { fontSize: 13, color: C.secondary, textTransform: 'uppercase' },
  sectionFooter: { fontSize: 13, color: C.secondary, paddingHorizontal: 16, paddingTop: 7, lineHeight: 18 },
  group: { backgroundColor: C.surface, borderRadius: R.md, ...curve, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 11, minHeight: 44 },
  tile: { alignItems: 'center', justifyContent: 'center', ...curve },
  segment: { flexDirection: 'row', backgroundColor: C.surface, borderRadius: 9, ...curve, padding: 2 },
  segmentItem: { flex: 1, height: 30, alignItems: 'center', justifyContent: 'center', borderRadius: 7, ...curve },
  segmentOn: { backgroundColor: C.thumb },
  segmentText: { fontSize: 13, fontWeight: '600', color: C.text },
  week: { flexDirection: 'row', gap: 6 },
  day: { flex: 1, alignItems: 'center', gap: 3, paddingVertical: 10, borderRadius: R.md, ...curve, backgroundColor: C.surface },
  dayOn: { backgroundColor: C.text },
  dayName: { fontSize: 11, fontWeight: '600', color: C.secondary, letterSpacing: 0.4 },
  dayNum: { fontSize: 20, fontWeight: '700', color: C.text },
  dayDot: { width: 5, height: 5, borderRadius: 3 },
  chip: { backgroundColor: C.surface, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  chipText: { fontSize: 14, color: C.text },
});
