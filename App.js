import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>

      {/* Area atas */}
      <View style={styles.topArea}>
        <View style={styles.red} />
        <View style={styles.blue} />
        <View style={styles.green} />
        <View style={styles.orange} />
      </View>

      {/* Area bawah */}
      <View style={styles.bottomArea} />

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },

  topArea: {
    height: 200,
    backgroundColor: 'black',
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  red: {
    flex: 1,
    height: 20,
    backgroundColor: 'red',
  },

  blue: {
    flex: 2,
    height: 60,
    backgroundColor: 'blue',
  },

  green: {
    flex: 3,
    height: 100,
    backgroundColor: 'green',
  },

  orange: {
    flex: 4,
    height: 160,
    backgroundColor: 'orange',
  },

  bottomArea: {
    flex: 1,
    backgroundColor: 'black',
  },
});