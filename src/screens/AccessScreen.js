import { Alert, Pressable, Text, View } from 'react-native';
import { GlassCard, GreenCard, Title, styles } from '../components';
import { colors } from '../theme';

export default function AccessScreen({ cards, toggleCard }) {
  return (
    <>
      <Title title="Access control" subtitle="Authorized cards and keypad PIN" />
      <GlassCard>
        <Text style={styles.heading}>RFID cards</Text>
        {cards.map((c) => (
          <View key={c.id} style={styles.row}>
            <View style={styles.flex}>
              <Text style={styles.bold}>{c.name}</Text>
              <Text style={styles.small}>{c.allowed ? 'Authorized' : 'Removed, no access'}</Text>
            </View>
            <Pressable accessibilityRole="button" onPress={() => toggleCard(c.id)} style={[styles.button, !c.allowed && styles.buttonOn]}>
              <Text style={[styles.small, !c.allowed && { color: colors.onSoft }]}>{c.allowed ? 'Remove' : 'Restore'}</Text>
            </Pressable>
          </View>
        ))}
      </GlassCard>

      <GlassCard>
        <Text style={styles.heading}>Keypad PIN</Text>
        <View style={styles.between}>
          <Text style={styles.title}>••••</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => Alert.alert('Not connected yet', 'Changing the PIN needs the ESP32 connection.')}
            style={[styles.button, styles.buttonOn]}
          >
            <Text style={[styles.small, { color: colors.onSoft }]}>Change PIN</Text>
          </Pressable>
        </View>
      </GlassCard>

      <GreenCard>
        <Text style={[styles.heading, styles.onGreen]}>Intrusion protection</Text>
        <Text style={[styles.text, styles.onGreen]}>After 3 wrong PIN attempts, the keypad is disabled for 30 seconds and the event is logged.</Text>
      </GreenCard>
    </>
  );
}
