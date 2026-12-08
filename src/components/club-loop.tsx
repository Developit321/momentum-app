import { useVideoPlayer, VideoView } from 'expo-video';
import { StyleSheet, View } from 'react-native';

import { VideoLoop, type GlowVariant } from '@/components/video-loop';
import type { ClubId } from '@/data/mock';

/**
 * Club footage, where we have it. Running Late Club's loop comes from the
 * hero video on runninglateclub.com (re-encoded to 960×540 MP4, 20 s).
 * Use it only with RLC's permission outside this prototype.
 */
const footage: Partial<Record<ClubId, number>> = {
  rlc: require('@/assets/videos/rlc-loop.mp4'),
};

export const hasFootage = (clubId: ClubId) => footage[clubId] !== undefined;

/**
 * A club's "video loop": real footage (muted, looping, cropped to fill) when
 * we have it, otherwise the soft drifting light stands in for it.
 */
export function ClubLoop({ clubId, variant = 'a', clean = false }: { clubId?: ClubId; variant?: GlowVariant; clean?: boolean }) {
  const source = clubId ? footage[clubId] : undefined;
  return <View pointerEvents="none" style={StyleSheet.absoluteFill}>{source ? <Footage source={source} clean={clean} /> : <VideoLoop variant={variant} />}</View>;
}

/** `clean` drops the darkening layers, for screens that put no text on the footage. */
function Footage({ source, clean }: { source: number; clean: boolean }) {
  const player = useVideoPlayer(source, (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });
  return (
    <View style={StyleSheet.absoluteFill}>
      <VideoView player={player} style={StyleSheet.absoluteFill} contentFit="cover" nativeControls={false} allowsPictureInPicture={false} />
      {/* Keep the copy readable: darken the footage, heaviest at the bottom. */}
      {!clean && <View style={styles.dim} />}
      {!clean && <View style={styles.fade} />}
    </View>
  );
}

const fill = { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 } as const;

const styles = StyleSheet.create({
  dim: { ...fill, backgroundColor: 'rgba(0,0,0,0.35)' },
  fade: { ...fill, backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0.95) 100%)' },
});
