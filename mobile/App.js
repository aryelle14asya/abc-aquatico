import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { View, ActivityIndicator, Text } from "react-native";

import TelaInicialScreen from "./src/screens/TelaInicialScreen";
import LoginScreen from "./src/screens/auth/LoginScreen";
import MatriculaScreen from "./src/screens/auth/MatriculaScreen";
import HomeScreenNova from "./src/screens/aluno/HomeScreenNova";
import AulaDetalhesScreen from "./src/screens/aluno/AulaDetalhesScreen";
import PagamentoScreen from "./src/screens/aluno/PagamentoScreen";
import LojaScreen from "./src/screens/aluno/LojaScreen";
import NotificacoesScreen from "./src/screens/aluno/NotificacoesScreen";
import ProfessorHomeScreen from "./src/screens/professor/HomeScreen";

import { colors } from "./src/styles/theme";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function AlunoTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="HomeAluno"
        component={HomeScreenNova}
        options={{
          tabBarLabel: "Início",
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>🏠</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Aulas"
        component={AulaDetalhesScreen}
        options={{
          tabBarLabel: "Aulas",
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>📅</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Pagamento"
        component={PagamentoScreen}
        options={{
          tabBarLabel: "Pagamentos",
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>💳</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Loja"
        component={LojaScreen}
        options={{
          tabBarLabel: "Loja",
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>🛒</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Notificacoes"
        component={NotificacoesScreen}
        options={{
          tabBarLabel: "Notificações",
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>🔔</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

function ProfessorTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="HomeProfessor"
        component={ProfessorHomeScreen}
        options={{
          tabBarLabel: "Início",
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>🏠</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [token, setToken] = useState(null);

  useEffect(() => {
    async function carregar() {
      try {
        const tokenSalvo = await AsyncStorage.getItem("token");
        const usuarioSalvo = await AsyncStorage.getItem("usuario");

        if (tokenSalvo && usuarioSalvo) {
          setToken(tokenSalvo);
          setUsuario(JSON.parse(usuarioSalvo));
        }
      } catch (erro) {
        console.error("Erro:", erro);
      } finally {
        setCarregando(false);
      }
    }

    carregar();
  }, []);

  const fazerLogin = async (email, senha) => {
    try {
      const apiUrl =
        process.env.EXPO_PUBLIC_API_URL || "http://192.168.1.100:5000";

      const response = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
      });

      const dados = await response.json();

      if (!response.ok) {
        throw new Error(dados.erro);
      }

      await AsyncStorage.setItem("token", dados.token);
      await AsyncStorage.setItem("usuario", JSON.stringify(dados.usuario));

      setToken(dados.token);
      setUsuario(dados.usuario);
    } catch (erro) {
      throw erro;
    }
  };

  if (carregando) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.primary,
        }}
      >
        <ActivityIndicator size="large" color={colors.secondary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!token ? (
          <Stack.Group>
            <Stack.Screen name="TelaInicial" component={TelaInicialScreen} />
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              initialParams={{ fazerLogin }}
            />
            <Stack.Screen name="Matricula" component={MatriculaScreen} />
          </Stack.Group>
        ) : usuario?.tipo === "aluno" ? (
          <Stack.Group>
            <Stack.Screen name="AlunoApp" component={AlunoTabs} />
            <Stack.Screen name="AulaDetalhes" component={AulaDetalhesScreen} />
          </Stack.Group>
        ) : usuario?.tipo === "professor" ? (
          <Stack.Screen name="ProfessorApp" component={ProfessorTabs} />
        ) : null}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
