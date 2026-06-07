import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ onNavigate }: { onNavigate: (s: any) => void }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Security Inspector - Mock Mobile</Text>
      <View style={styles.buttonRow}>
        <Button title="Câmeras" onPress={() => onNavigate({ name: 'cameras' })} />
      </View>
      <View style={styles.buttonRow}>
        <Button title="Funcionários" onPress={() => onNavigate({ name: 'employees' })} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 20, textAlign: 'center', marginBottom: 24 },
  buttonRow: { marginVertical: 8 },
});
