import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Camera, ZonaPerigo, PontoDeTrabalho } from '../types/models';

const cameras: Camera[] = require('../data/cameras.json');
const zonas: ZonaPerigo[] = require('../data/zonas_perigo.json');
const pontos: PontoDeTrabalho[] = require('../data/pontos_trabalho.json');

export default function CameraDetail({ cameraId, onNavigate }: { cameraId: number; onNavigate: (s: any) => void }) {
  const camera = cameras.find((c) => c.id === cameraId);
  const related = zonas.filter((z) => z.cameraId === cameraId);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{camera?.nomeExibicao}</Text>
      <Text style={styles.sub}>{camera?.uri}</Text>

      <Text style={styles.section}>Zonas de Perigo</Text>
      <FlatList
        data={related}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => {
          const pt = pontos.find((p) => p.id === item.pontoDeTrabalhoId);
          return (
            <View style={styles.zone}>
              <Text style={styles.zoneTitle}>Zona: {item.id}</Text>
              <Text>Ponto: {pt?.nome ?? '—'}</Text>
              <Text>AreaString: {item.areaString}</Text>
              <Text>Data criação: {item.dataCriacao}</Text>
            </View>
          );
        }}
      />

      <View style={styles.back}>
        <TouchableOpacity onPress={() => onNavigate({ name: 'cameras' })}><Text style={{color:'#007AFF'}}>Voltar</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 18, fontWeight: '700' },
  sub: { color: '#666', marginBottom: 12 },
  section: { marginTop: 12, marginBottom: 8, fontWeight: '600' },
  zone: { padding: 10, borderBottomWidth: 1, borderColor: '#eee' },
  zoneTitle: { fontWeight: '600' },
  back: { padding: 12, alignItems: 'flex-start' },
});
