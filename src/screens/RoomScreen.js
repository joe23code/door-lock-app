import { Text, View } from 'react-native';
import { BulbIcon, GlassCard, GreenCard, Title, styles } from '../components';
import { colors } from '../theme';

export default function RoomScreen({ data }) {
  const { people, lightOn } = data.status;
  const max = Math.max(1, ...data.history.map((h) => h.count));
  return (
    <>
      <Title title="People and light" subtitle="Counted by two IR sensors" />
      <GlassCard style={{ alignItems: 'center' }}>
        <View style={{ width: 170, height: 170, borderRadius: 85, borderWidth: 14, borderColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 56, fontWeight: '800', color: colors.ink }}>{people}</Text>
          <Text style={styles.small}>people inside</Text>
        </View>
        <View style={[styles.tiles, { alignSelf: 'stretch', marginTop: 14 }]}>
          {[['Entries today', data.entries], ['Exits today', data.exits]].map(([label, value]) => (
            <View key={label} style={[styles.strip, styles.flex, { flexDirection: 'column', alignItems: 'center' }]}>
              <Text style={styles.title}>{value}</Text>
              <Text style={styles.small}>{label}</Text>
            </View>
          ))}
        </View>
      </GlassCard>

      <GreenCard style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <BulbIcon />
        <View style={styles.flex}>
          <Text style={styles.title}>Light is {lightOn ? 'on' : 'off'}</Text>
          <Text style={styles.small}>Automatic. Turns off 5 seconds after the room is empty.</Text>
        </View>
      </GreenCard>

      <GlassCard>
        <Text style={styles.heading}>People inside today</Text>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 14 }}>
          {data.history.map((h) => (
            <View key={h.time} style={{ flex: 1, alignItems: 'center' }}>
              <Text style={styles.small}>{h.count}</Text>
              <View style={{ alignSelf: 'stretch', height: 4 + (h.count / max) * 60, borderRadius: 8, backgroundColor: colors.accent }} />
              <Text style={styles.small}>{h.time}</Text>
            </View>
          ))}
        </View>
      </GlassCard>
    </>
  );
}
