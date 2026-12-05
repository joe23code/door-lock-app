import { StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from './theme';

export function GlassCard({ children, style }) {
  return (
    <BlurView intensity={40} tint="dark" style={[styles.card, styles.glass, style]}>
      {children}
    </BlurView>
  );
}

export function GreenCard({ children, style }) {
  return (
    <LinearGradient colors={[colors.moss, colors.deep]} style={[styles.card, styles.solid, style]}>
      {children}
    </LinearGradient>
  );
}

// Icons drawn with plain views, so no extra package is needed.
export function LockIcon() {
  return (
    <View accessible accessibilityLabel="Door lock" style={{ alignItems: 'center' }}>
      <View style={styles.shackle} />
      <View style={styles.lockBody} />
    </View>
  );
}

export function BulbIcon() {
  return (
    <View style={{ alignItems: 'center' }}>
      <View style={styles.bulb} />
      <View style={styles.bulbBase} />
    </View>
  );
}

export function Title({ title, subtitle }) {
  return (
    <View>
      <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      <Text style={styles.text}>{subtitle}</Text>
    </View>
  );
}

export function Row({ label, value, note, first }) {
  return (
    <View style={[styles.row, !first && styles.divider]}>
      <Text style={[styles.text, styles.flex]}>{label}</Text>
      <View style={styles.right}>
        <Text style={styles.bold}>{value}</Text>
        {note ? <Text style={styles.small}>{note}</Text> : null}
      </View>
    </View>
  );
}

export function LogItem({ item }) {
  const dot = item.denied ? colors.dangerDot : item.type === 'Light' ? colors.amber : colors.accent;
  return (
    <View style={styles.log}>
      <View style={[styles.bar, { backgroundColor: dot }]} />
      <View style={styles.flex}>
        <Text style={styles.bold}>{item.title}</Text>
        <Text style={styles.small}>{item.detail}</Text>
      </View>
      <Text style={styles.small}>{item.time}</Text>
    </View>
  );
}

export const styles = StyleSheet.create({
  card: { borderRadius: 24, padding: 16, overflow: 'hidden' },
  glass: { backgroundColor: colors.glass, borderWidth: 1, borderColor: colors.glassBorder },
  solid: { borderWidth: 1, borderColor: colors.glassBorder },
  huge: { fontSize: 34, fontWeight: '800', color: colors.ink },
  pill: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 12, borderRadius: 22, backgroundColor: colors.glass, borderWidth: 1, borderColor: colors.glassBorder },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent },
  circle: { width: 92, height: 92, borderRadius: 46, borderWidth: 5, borderColor: colors.soft, backgroundColor: colors.glass, alignItems: 'center', justifyContent: 'center' },
  strip: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 6, padding: 12, borderRadius: 16, backgroundColor: colors.glass, borderWidth: 1, borderColor: colors.glassBorder },
  tiles: { flexDirection: 'row', gap: 12 },
  shackle: { width: 22, height: 17, borderWidth: 3, borderBottomWidth: 0, borderColor: colors.ink, borderTopLeftRadius: 11, borderTopRightRadius: 11 },
  lockBody: { width: 34, height: 25, borderWidth: 3, borderColor: colors.ink, borderRadius: 7 },
  bulb: { width: 28, height: 28, borderRadius: 14, borderWidth: 3, borderColor: colors.ink },
  bulbBase: { width: 14, height: 9, borderWidth: 3, borderTopWidth: 0, borderColor: colors.ink, borderBottomLeftRadius: 4, borderBottomRightRadius: 4 },
  title: { fontSize: 23, fontWeight: '800', color: colors.ink },
  heading: { fontSize: 16, fontWeight: '800', color: colors.ink, marginBottom: 6 },
  text: { fontSize: 13, color: colors.ink },
  bold: { fontSize: 14, fontWeight: '700', color: colors.ink },
  small: { fontSize: 12, color: colors.ink },
  onGreen: { color: colors.ink },
  flex: { flex: 1 },
  right: { alignItems: 'flex-end', flexShrink: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 9 },
  divider: { borderTopWidth: 1, borderTopColor: colors.line },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  log: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 },
  bar: { width: 8, height: 34, borderRadius: 4 },
  button: { minHeight: 44, paddingHorizontal: 18, borderRadius: 22, borderWidth: 1, borderColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  buttonOn: { backgroundColor: colors.soft, borderColor: colors.soft },
});
