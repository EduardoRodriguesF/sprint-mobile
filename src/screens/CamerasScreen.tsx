import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Camera } from '../types/models';

const cameras: Camera[] = require('../data/cameras.json');

export default function CamerasScreen({ onNavigate }: { onNavigate: (s: any) => void }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Câmeras</Text>
      <FlatList
        data={cameras}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => onNavigate({ name: 'cameraDetail', params: { cameraId: item.id } })}>
            <Text style={styles.itemTitle}>{item.nomeExibicao}</Text>
            <Text style={styles.itemSub}>{item.uri}</Text>
          </TouchableOpacity>
        )}
      />
      <View style={styles.back}>
        <TouchableOpacity onPress={() => onNavigate({ name: 'home' })}><Text style={{color:'#007AFF'}}>Voltar</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 18, marginBottom: 12 },
  item: { padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  itemTitle: { fontWeight: '600' },
  itemSub: { color: '#666', marginTop: 4 },
  back: { padding: 12, alignItems: 'flex-start' },
});
