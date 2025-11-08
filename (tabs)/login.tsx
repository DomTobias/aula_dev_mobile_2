import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useRouter, Link } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter(); // Para navegação
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleLogin() {
    if (email.trim() === '' || password.trim() === '') {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    // Exemplo simples de login local (simulado)
    if (email === 'admin@teste.com' && password === '123456') {
      Alert.alert('Sucesso', 'Login realizado com sucesso!');
      // Redireciona para a tela principal (home)
      router.push('/(tabs)/index');
    } else {
      Alert.alert('Erro', 'E-mail ou senha incorretos.');
    }
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Bem-vindo 👋
      </ThemedText>
      <ThemedText type="subtitle" style={styles.subtitle}>
        Faça login para continuar
      </ThemedText>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        placeholderTextColor="#888"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        placeholderTextColor="#888"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <ThemedText type="defaultSemiBold" style={styles.buttonText}>
          Entrar
        </ThemedText>
      </TouchableOpacity>

      <Link href="/(tabs)/register" style={styles.link}>
        <ThemedText type="link">Criar nova conta</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 16,
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 16,
  },
  input: {
    height: 50,
    borderColor: '#999',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
  },
  link: {
    textAlign: 'center',
    marginTop: 8,
  },
});
