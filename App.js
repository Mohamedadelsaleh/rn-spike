import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.kicker}>INSTINCT · WEEK 0 SPIKE</Text>
      <Text style={styles.title}>RN Spike</Text>
      <Text style={styles.body}>
        React Native 0.88 on Expo SDK 58, built into an APK from source. If you
        are reading this on the phone, the pipeline works.
      </Text>
      <View style={styles.row}>
        <Text style={styles.chip}>SDK 58</Text>
        <Text style={styles.chip}>RN 0.88</Text>
        <Text style={styles.chip}>New Architecture</Text>
      </View>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0C0C0D', alignItems: 'flex-start', justifyContent: 'center', padding: 28 },
  kicker: { color: '#F2B84B', fontSize: 12, letterSpacing: 2, marginBottom: 14 },
  title: { color: '#F5F1EC', fontSize: 44, fontWeight: '700', marginBottom: 14 },
  body: { color: '#A8A29A', fontSize: 16, lineHeight: 24, marginBottom: 26 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { color: '#FF5A3C', borderColor: '#2A2629', borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6, fontSize: 12 },
});
