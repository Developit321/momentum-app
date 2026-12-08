import { Image } from 'expo-image';
import { useState } from 'react';
import { FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { select, tap } from '@/components/haptics';
import { Icon } from '@/components/icon';
import { C } from '@/theme';

/**
 * Full-screen photo viewer: swipe sideways between photos, pinch or
 * double-tap to zoom (iOS), tap the close button to dismiss.
 */
export function PhotoViewer({ photos, index, name, onClose }: { photos: number[]; index: number | null; name: string; onClose: () => void }) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [page, setPage] = useState(index ?? 0);
  const [opened, setOpened] = useState(index);

  // Jump the counter to the tapped photo each time the viewer opens.
  if (index !== opened) {
    setOpened(index);
    if (index !== null) setPage(index);
  }

  const close = () => {
    tap();
    onClose();
  };

  return (
    <Modal visible={index !== null} transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <View style={styles.root}>
        {index !== null && (
          <FlatList
            data={photos}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            initialScrollIndex={index}
            getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
            keyExtractor={(_, i) => String(i)}
            onMomentumScrollEnd={(e) => {
              const next = Math.round(e.nativeEvent.contentOffset.x / width);
              if (next !== page) select();
              setPage(next);
            }}
            renderItem={({ item, index: i }) => (
              <ScrollView
                style={{ width, height }}
                contentContainerStyle={styles.page}
                maximumZoomScale={3}
                minimumZoomScale={1}
                bouncesZoom
                centerContent
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}>
                <Image source={item} contentFit="contain" accessibilityLabel={`${name} photo ${i + 1} of ${photos.length}`} style={{ width, height }} />
              </ScrollView>
            )}
          />
        )}

        <View pointerEvents="box-none" style={[styles.top, { paddingTop: insets.top + 8 }]}>
          <Text style={styles.count}>
            {page + 1} / {photos.length}
          </Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Close photos" onPress={close} hitSlop={10} style={({ pressed }) => [styles.close, pressed && { opacity: 0.7 }]}>
            <Icon name={{ ios: 'xmark', android: 'close' }} size={16} weight="semibold" />
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  page: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  top: { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 },
  count: { fontSize: 13, fontWeight: '500', color: C.secondary, letterSpacing: 2.4 },
  close: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.14)' },
});
