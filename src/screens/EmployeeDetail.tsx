import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Funcionario } from '../types/models';

const funcionarios: Funcionario[] = require('../data/funcionarios.json');

export default function EmployeeDetail({ employeeId, onNavigate }: { employeeId: number; onNavigate: (s: any) => void }) {
  const emp = funcionarios.find((f) => f.id === employeeId);

  if (!emp) return (
    <View style={styles.container}><Text>Funcionário não encontrado</Text></View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{emp.nome}</Text>
      <Text style={styles.sub}>{emp.cargo} — {emp.setor}</Text>

      <Text style={styles.section}>Certificados</Text>
      {emp.certificados && emp.certificados.length > 0 ? (
        emp.certificados.map((c) => (
          <View key={c.id} style={styles.cert}>
            <Text style={{ fontWeight: '600' }}>{c.nome}</Text>
            <Text>{c.dataEmissao}</Text>
          </View>
        ))
      ) : (
        <Text>—</Text>
      )}

      <View style={styles.back}>
        <TouchableOpacity onPress={() => onNavigate({ name: 'employees' })}><Text style={{color:'#007AFF'}}>Voltar</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  title: { fontSize: 18, fontWeight: '700' },
  sub: { color: '#666', marginBottom: 12 },
  section: { marginTop: 12, marginBottom: 8, fontWeight: '600' },
  cert: { padding: 8, borderBottomWidth: 1, borderColor: '#eee' },
  back: { padding: 12, alignItems: 'flex-start' },
});
