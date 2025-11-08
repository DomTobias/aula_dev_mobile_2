import React, { useState, useEffect } from 'react';
import { StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useRouter } from 'expo-router';

interface Item {
  id: number;
  nome: string;
  descricao: string;
}

export default function ConsultaScreen() {
  const router = useRouter();
  const [busca, setBusca] = useState('');
  const [dados, setDados] = useState<Item[]>([]);
  const [filtrados, setFiltrados] = useState<Item[]>([]);

  useEffect(() => {
    // Simulação de dados (exemplo)
    const registros: Item[] = [
      { id: 1, nome: 'Rex', descricao: 'Cachorro - Vacina em dia' },
      { id: 2, nome: 'Mimi', descricao: 'Gato - Castrado' },
      { id: 3, nome: 'Thor', descricao: 'Cachorro - Retorno marcado' },
    ];

    setDados(registros);
    setFiltrados(registros);
  }, []);

  useEffect(() => {
    const resultado = dados.filter(item =>
      item.nome.toLowerCase().includes(busca.toLowerCase())
    );
    setFiltrados(resultado);
  }, [busca, dados]);

  function abrirDetalhes(item: Item) {
    // Exemplo: navegar para detalhes
    // router.push(`/detalhes/${item.id}`);
    alert(`Selecionado: ${item.nome}`);
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Consulta de Registros 🔍
      </ThemedText>

      <TextInput
        style={styles.input}
        placeholder="Buscar por nome..."
        placeholderTextColor="#888"
        value={busca}
        onChangeText={setBusca}
      />

      <FlatList
        data={filtrados}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => abrirDetalhes(item)}
          >
            <ThemedText type="defaultSemiBold">{item.nome}</ThemedText>
            <ThemedText>{item.descricao}</ThemedText>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <ThemedText style={{ textAlign: 'center', marginTop: 20 }}>
            Nenhum registro encontrado.
          </ThemedText>
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  title: {
    textAlign: 'center',
  },
  input: {
    height: 45,
    borderColor: '#aaa',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 16,
    marginBottom: 12,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f2f2f2',
    marginBottom: 8,
  },
});
