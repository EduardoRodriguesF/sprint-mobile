import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Funcionario } from '../types/models';

const funcionarios: Funcionario[] = require('../data/funcionarios.json');

export default function EmployeesScreen({ onNavigate }: { onNavigate: (s: any) => void }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Funcionários</Text>
      <FlatList
        data={funcionarios}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => onNavigate({ name: 'employeeDetail', params: { employeeId: item.id } })}>
            <Text style={styles.itemTitle}>{item.nome}</Text>
            <Text style={styles.itemSub}>{item.cargo} — {item.setor}</Text>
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
