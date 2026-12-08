import { View } from 'react-native';

/**
 * A deterministic, QR-looking grid seeded from a string. It is not a
 * scannable code: swap for a real QR library when check-in is built.
 */
export function QrMock({ seed, size = 180, fg = '#000', bg = '#fff', cells = 21 }: { seed: string; size?: number; fg?: string; bg?: string; cells?: number }) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const rand = () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 1000) / 1000;
  };
  const pad = size * 0.06;
  const cell = (size - pad * 2) / cells;
  const finder = (r: number, c: number) => {
    const inBox = (r0: number, c0: number) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7;
    const box = inBox(0, 0) ? [0, 0] : inBox(0, cells - 7) ? [0, cells - 7] : inBox(cells - 7, 0) ? [cells - 7, 0] : null;
    if (!box) return null;
    const rr = r - box[0];
    const cc = c - box[1];
    const ring = rr === 0 || rr === 6 || cc === 0 || cc === 6;
    const core = rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4;
    return ring || core;
  };
  const dots: { r: number; c: number }[] = [];
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const f = finder(r, c);
      const near = (r < 8 && c < 8) || (r < 8 && c >= cells - 8) || (r >= cells - 8 && c < 8);
      if (f === true || (f === null && !near && rand() > 0.52)) dots.push({ r, c });
    }
  }
  return (
    <View style={{ width: size, height: size, backgroundColor: bg, borderRadius: 12, borderCurve: 'continuous' }}>
      {dots.map(({ r, c }) => (
        <View key={`${r}-${c}`} style={{ position: 'absolute', left: pad + c * cell, top: pad + r * cell, width: cell + 0.3, height: cell + 0.3, backgroundColor: fg }} />
      ))}
    </View>
  );
}
