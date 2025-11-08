import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { supabase } from './supabaseClient'; // ajuste o caminho se necessário

export default function AuthScreen() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  async function handleLogin() {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: senha,
    });

    setMensagem(error ? error.message : 'Login realizado com sucesso!');
  }

  async function handleCadastro() {
    const { error } = await supabase.auth.signUp({
      email,
      password: senha,
    });

    setMensagem(error ? error.message : 'Usuário cadastrado com sucesso!');
  }

  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>Autenticação</Text>

      <TextInput
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        style={estilos.input}
      />

      <TextInput
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
        style={estilos.input}
      />

      <Button title="Entrar" onPress={handleLogin} />
      <Button title="Cadastrar" onPress={handleCadastro} />

      <Text>{mensagem}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
  },
  input: {
    width: '80%',
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
});
