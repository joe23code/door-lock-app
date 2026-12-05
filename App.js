import { useState } from 'react';
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { colors } from './src/theme';
import { sample } from './src/data';
import HomeScreen from './src/screens/HomeScreen';
import ActivityScreen from './src/screens/ActivityScreen';
import RoomScreen from './src/screens/RoomScreen';
import AccessScreen from './src/screens/AccessScreen';
import DeviceScreen from './src/screens/DeviceScreen';

const TABS = ['Home', 'Activity', 'Room', 'Access'];
const SCREENS = {
  Home: HomeScreen,
  Activity: ActivityScreen,
  Room: RoomScreen,
  Access: AccessScreen,
  Device: DeviceScreen,
};

export default function App() {
  const [screen, setScreen] = useState('Home');
  // Cards live here so removals stay when you switch tabs.
  const [cards, setCards] = useState(sample.cards);
  const Screen = SCREENS[screen];

  const toggleCard = (id) =>
    setCards((list) => list.map((c) => (c.id === id ? { ...c, allowed: !c.allowed } : c)));

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <LinearGradient colors={colors.background} style={styles.fill}>
        <View style={[styles.blob, { top: 140, right: -110 }]} />
        <View style={[styles.blob, { bottom: 90, left: -130, opacity: 0.25 }]} />
        <SafeAreaView style={styles.fill}>
          <ScrollView key={screen} contentContainerStyle={styles.content}>
            <Screen data={sample} cards={cards} toggleCard={toggleCard} go={setScreen} />
          </ScrollView>
          <View style={styles.tabs}>
            {TABS.map((tab) => {
              const active = tab === screen;
              return (
                <Pressable
                  key={tab}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: active }}
                  onPress={() => setScreen(tab)}
                  style={[styles.tab, active && styles.tabActive]}
                >
                  <Text style={[styles.tabText, active && { color: colors.onSoft }]}>{tab}</Text>
                </Pressable>
              );
            })}
          </View>
        </SafeAreaView>
      </LinearGradient>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, overflow: 'hidden' },
  blob: { position: 'absolute', width: 260, height: 260, borderRadius: 130, backgroundColor: colors.mint, opacity: 0.4 },
  content: { padding: 18, gap: 12 },
  tabs: { flexDirection: 'row', marginHorizontal: 18, marginBottom: 12, padding: 6, borderRadius: 28, backgroundColor: colors.glass, borderWidth: 1, borderColor: colors.glassBorder },
  tab: { flex: 1, paddingVertical: 14, borderRadius: 22, alignItems: 'center' },
  tabActive: { backgroundColor: colors.soft },
  tabText: { fontSize: 12, fontWeight: '700', color: colors.ink },
});
