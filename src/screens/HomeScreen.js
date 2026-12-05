import { Pressable, Text, View } from 'react-native';
import { GlassCard, GreenCard, LockIcon, styles } from '../components';
import { colors } from '../theme';

export default function HomeScreen({ data, go }) {
  const s = data.status;
  // Newest granted access, newest entry or exit, and newest denied attempt.
  const recent = [
    data.log.find((i) => i.type === 'Access' && !i.denied),
    data.log.find((i) => i.type === 'People'),
    data.log.find((i) => i.denied),
  ].filter(Boolean);
  const last = recent[0];

  return (
    <>
      <View style={styles.between}>
        <View style={styles.flex}>
          <Text accessibilityRole="header" style={styles.title}>Smart Bungalow</Text>
          <Text style={styles.text}>Door and occupancy monitor</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityHint="Shows the prototype device" onPress={() => go('Device')} style={styles.pill}>
          <View style={styles.dot} />
          <Text style={styles.small}>ESP32 online</Text>
        </Pressable>
      </View>

      <GreenCard style={{ padding: 20, gap: 16 }}>
        <View style={styles.between}>
          <View style={styles.flex}>
            <Text style={styles.bold}>Front door</Text>
            <Text style={styles.huge}>{s.locked ? 'Locked' : 'Unlocked'}</Text>
            <Text style={styles.text}>Door {s.doorClosed ? 'closed' : 'open'} (reed sensor)</Text>
          </View>
          <View style={styles.circle}>
            <LockIcon />
          </View>
        </View>
        <View style={styles.strip}>
          <Text style={styles.small}>Keypad active, {s.failedTries} failed tries</Text>
          {last ? <Text style={styles.small}>Last: {last.time}</Text> : null}
        </View>
      </GreenCard>

      <View style={styles.tiles}>
        {[
          ['People inside', String(s.people), `${data.entries} entries, ${data.exits} exits`],
          ['Room light', s.lightOn ? 'On' : 'Off', 'Automatic'],
        ].map(([label, value, note]) => (
          <Pressable key={label} accessibilityRole="button" onPress={() => go('Room')} style={styles.flex}>
            <GlassCard>
              <Text style={styles.small}>{label}</Text>
              <Text style={styles.huge}>{value}</Text>
              <Text style={styles.small}>{note}</Text>
            </GlassCard>
          </Pressable>
        ))}
      </View>

      <GlassCard>
        <View style={styles.between}>
          <Text style={styles.heading}>Recent activity</Text>
          <Pressable accessibilityRole="button" hitSlop={16} onPress={() => go('Activity')}>
            <Text style={styles.bold}>See all</Text>
          </Pressable>
        </View>
        {recent.map((item) => (
          <View key={item.id} style={styles.row}>
            <View style={styles.flex}>
              <Text style={[styles.bold, item.denied && { color: colors.dangerDot }]}>{item.title}</Text>
              <Text style={styles.small}>{item.detail}</Text>
            </View>
            <Text style={styles.small}>{item.time}</Text>
          </View>
        ))}
      </GlassCard>
    </>
  );
}
