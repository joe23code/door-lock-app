import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { GlassCard, LogItem, Title, styles } from '../components';
import { colors } from '../theme';

const FILTERS = ['All', 'Access', 'People', 'Light'];

export default function ActivityScreen({ data }) {
  const [filter, setFilter] = useState('All');
  const rows = data.log.filter((i) => filter === 'All' || i.type === filter);
  return (
    <>
      <Title title="Activity log" subtitle="Today, NTP time-stamped" />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {FILTERS.map((f) => {
          const on = f === filter;
          return (
            <Pressable
              key={f}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              onPress={() => setFilter(f)}
              style={[styles.button, on && styles.buttonOn]}
            >
              <Text style={[styles.bold, on && { color: colors.onSoft }]}>{f}</Text>
            </Pressable>
          );
        })}
      </View>
      {rows.map((item) => (
        <GlassCard key={item.id} style={{ paddingVertical: 6 }}>
          <LogItem item={item} />
        </GlassCard>
      ))}
    </>
  );
}
