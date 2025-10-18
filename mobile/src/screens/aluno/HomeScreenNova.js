// ==================== ARQUIVO 1: mobile/src/screens/aluno/HomeScreenNova.js ====================

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  useSafeAreaInsets,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, fonts, spacing, borderRadius, shadows } from '../../styles/theme';
import { Button, Badge } from '../../components';

export default function HomeScreenNova({ navigation }) {
  const insets = useSafeAreaInsets();
  const [usuario, setUsuario] = useState(null);
  const [proximaAula, setProximaAula] = useState({
    dia: 'Sábado',
    data: '12/10',
    hora: '08:00',
    local: 'Perola Recpções',
  });

  const [competicoes, setCompeticoes] = useState([
    {
      id: 1,
      titulo: 'Campeonato Regional',
      data: '15/11/2025',
      local: 'Toritama',
      icone: '🏆',
    },
    {
      id: 2,
      titulo: 'Copa ABC',
      data: '20/12/2025',
      local: 'Santa Cruz do Capibaribe',
      icone: '🏆',
    },
  ]);

  const [minhasAulas, setMinhasAulas] = useState([
    {
      id: 1,
      data: '12/10/2025',
      hora: '08:00',
      status: 'proxima',
    },
    {
      id: 2,
      data: '14/10/2025',
      hora: '10:00',
      status: 'proxima',
    },
    {
      id: 3,
      data: '16/10/2025',
      hora: '14:00',
      status: 'proxima',
    },
  ]);

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      const usuarioSalvo = await AsyncStorage.getItem('usuario');
      if (usuarioSalvo) {
        setUsuario(JSON.parse(usuarioSalvo));
      }
    } catch (erro) {
      console.error('Erro ao carregar dados:', erro);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Card Bem-vindo com Próxima Aula */}
      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeTitle}>Bem-vindo, Aluno! 👋</Text>
        <Text style={styles.proximaAulaLabel}>
          Próxima aula: {proximaAula.dia}, {proximaAula.data} às {proximaAula.hora}
        </Text>
        <Button
          title="Fazer Check-in"
          variant="primary"
          size="lg"
          onPress={() => navigation.navigate('AulaDetalhes')}
          style={styles.checkinBtn}
        />
      </View>

      {/* Próximas Competições */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏆 Próximas Competições</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.competicoesScroll}
        >
          {competicoes.map((comp) => (
            <View key={comp.id} style={styles.competicaoCard}>
              <Text style={styles.competicaoIcone}>{comp.icone}</Text>
              <Text style={styles.competicaoTitulo}>{comp.titulo}</Text>
              <Text style={styles.competicaoData}>{comp.data}</Text>
              <Text style={styles.competicaoLocal}>{comp.local}</Text>
              <Button
                title="Inscrever-se"
                variant="accent"
                size="sm"
                onPress={() => {}}
                style={styles.inscreveBtn}
              />
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Minhas Aulas */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Minhas Aulas</Text>
        
        {minhasAulas.map((aula, index) => (
          <View key={aula.id} style={styles.aulaItem}>
            <View style={styles.aulaInfo}>
              <Text style={styles.aulaData}>{aula.data}</Text>
              <Text style={styles.aulaHora}>{aula.hora}</Text>
            </View>
            <Button
              title="Próxima"
              variant="accent"
              size="sm"
              onPress={() => navigation.navigate('AulaDetalhes')}
              style={styles.proximaBtn}
            />
          </View>
        ))}

        {/* Ver mais aulas */}
        <TouchableOpacity style={styles.verMaisBtn}>
          <Text style={styles.verMaisText}>Ver todas as minhas aulas →</Text>
        </TouchableOpacity>
      </View>

      {/* Rápidos Links */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ações Rápidas</Text>
        <View style={styles.acoesBotoes}>
          <TouchableOpacity style={styles.acaoCard}>
            <Text style={styles.acaoIcone}>💳</Text>
            <Text style={styles.acaoTexto}>Pagamentos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.acaoCard}>
            <Text style={styles.acaoIcone}>🛒</Text>
            <Text style={styles.acaoTexto}>Loja</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.acaoCard}>
            <Text style={styles.acaoIcone}>📋</Text>
            <Text style={styles.acaoTexto}>Avisos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.acaoCard}>
            <Text style={styles.acaoIcone}>👤</Text>
            <Text style={styles.acaoTexto}>Perfil</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Footer com logout */}
      <View style={styles.footerContainer}>
        <Button
          title="Sair da Conta"
          variant="outline"
          onPress={async () => {
            await AsyncStorage.removeItem('token');
            await AsyncStorage.removeItem('usuario');
          }}
          style={styles.logoutBtn}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  logoContainer: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  logo: {
    width: 150,
    height: 100,
  },
  welcomeCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    backgroundColor: colors.accent,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    ...shadows.lg,
  },
  welcomeTitle: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.xl,
    fontWeight: fonts.weights.bold,
    color: colors.text.white,
    marginBottom: spacing.md,
  },
  proximaAulaLabel: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.text.white,
    marginBottom: spacing.lg,
  },
  checkinBtn: {
    backgroundColor: colors.surface,
  },
  section: {
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  sectionTitle: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.primary,
    marginBottom: spacing.lg,
  },
  competicoesScroll: {
    marginHorizontal: -spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  competicaoCard: {
    backgroundColor: colors.secondary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginRight: spacing.md,
    width: 280,
    justifyContent: 'space-between',
    ...shadows.md,
  },
  competicaoIcone: {
    fontSize: 40,
    marginBottom: spacing.md,
  },
  competicaoTitulo: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.text.white,
    marginBottom: spacing.sm,
  },
  competicaoData: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.text.white,
    marginBottom: spacing.xs,
  },
  competicaoLocal: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.text.white,
    marginBottom: spacing.lg,
  },
  inscreveBtn: {
    marginTop: spacing.md,
  },
  aulaItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.secondary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  aulaInfo: {
    flex: 1,
  },
  aulaData: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.text.white,
  },
  aulaHora: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.text.white,
    marginTop: spacing.xs,
  },
  proximaBtn: {
    marginLeft: spacing.md,
  },
  verMaisBtn: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  verMaisText: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.primary,
    fontWeight: fonts.weights.semibold,
  },
  acoesBotoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  acaoCard: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  acaoIcone: {
    fontSize: 40,
    marginBottom: spacing.md,
  },
  acaoTexto: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.base,
    fontWeight: fonts.weights.bold,
    color: colors.primary,
    textAlign: 'center',
  },
  footerContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  logoutBtn: {
    marginBottom: spacing.lg,
  },
});