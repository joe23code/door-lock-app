import { Text } from 'react-native';
import { GlassCard, GreenCard, Row, Title, styles } from '../components';

export default function DeviceScreen({ data }) {
  return (
    <>
      <Title title="Prototype device" subtitle="Miniature bungalow, 30 × 25 × 20 cm" />
      <GreenCard>
        <Text style={[styles.heading, styles.onGreen]}>How data reaches your phone</Text>
        <Text style={[styles.text, styles.onGreen]}>Sensors → ESP32 DevKit V1 → Wi-Fi → Dashboard</Text>
      </GreenCard>
      <GlassCard>
        <Text style={styles.heading}>ESP32 connections</Text>
        {data.pins.map(([part, pin], i) => <Row key={part} first={i === 0} label={part} value={pin} />)}
      </GlassCard>
    </>
  );
}
