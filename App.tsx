import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import CamerasScreen from './src/screens/CamerasScreen';
import CameraDetail from './src/screens/CameraDetail';
import EmployeesScreen from './src/screens/EmployeesScreen';
import EmployeeDetail from './src/screens/EmployeeDetail';

type Screen =
  | { name: 'home' }
  | { name: 'cameras' }
  | { name: 'cameraDetail'; params: { cameraId: number } }
  | { name: 'employees' }
  | { name: 'employeeDetail'; params: { employeeId: number } };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' });

  const go = (s: Screen) => setScreen(s);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        {screen.name === 'home' && <HomeScreen onNavigate={go} />}
        {screen.name === 'cameras' && <CamerasScreen onNavigate={go} />}
        {screen.name === 'cameraDetail' && (
          <CameraDetail onNavigate={go} cameraId={screen.params.cameraId} />
        )}
        {screen.name === 'employees' && <EmployeesScreen onNavigate={go} />}
        {screen.name === 'employeeDetail' && (
          <EmployeeDetail onNavigate={go} employeeId={screen.params.employeeId} />
        )}
        <StatusBar style="auto" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
