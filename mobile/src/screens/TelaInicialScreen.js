import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  Animated,
} from 'react-native';
import { colors, fonts, spacing, borderRadius, shadows } from '../styles/theme';

export default function TelaInicialScreen({ navigation }) {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const slideAnim = React.useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Animated.View
        style={[
          styles.headerContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <View style={styles.logoContainer}>
          <Text style={styles.logoEmoji}>🌊</Text>
          <Text style={styles.logoText}>ABC</Text>
        </View>

        <Text style={styles.mainTitle}>ABC Aquático</Text>
        <Text style={styles.subtitle}>Escola de Natação</Text>
        <Text style={styles.tagline}>Aprenda a nadar com segurança e diversão</Text>
      </Animated.View>

      <Animated.View
        style={[
          styles.optionsContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <TouchableOpacity
          style={[styles.optionCard, styles.alunoCard]}
          onPress={() => navigation.navigate('Login', { tipo: 'aluno' })}
          activeOpacity={0.8}
        >
          <View style={styles.cardIcon}>
            <Text style={styles.iconText}>👤</Text>
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Sou Aluno</Text>
            <Text style={styles.cardDescription}>Faça login para acessar suas aulas</Text>
          </View>
          <Text style={styles.cardArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.optionCard, styles.professorCard]}
          onPress={() => navigation.navigate('Login', { tipo: 'professor' })}
          activeOpacity={0.8}
        >
          <View style={styles.cardIcon}>
            <Text style={styles.iconText}>👨‍🏫</Text>
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Sou Professor</Text>
            <Text style={styles.cardDescription}>Acesse a área administrativa</Text>
          </View>
          <Text style={styles.cardArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.optionCard, styles.matriculaCard]}
          onPress={() => navigation.navigate('Matricula')}
          activeOpacity={0.8}
        >
          <View style={styles.cardIcon}>
            <Text style={styles.iconText}>📝</Text>
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Fazer Matrícula</Text>
            <Text style={styles.cardDescription}>Cadastre-se como novo aluno</Text>
          </View>
          <Text style={styles.cardArrow}>›</Text>
        </TouchableOpacity>
      </Animated.View>

      <View style={styles.infoContainer}>
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>📍</Text>
          <View style={styles.infoText}>
            <Text style={styles.infoTitle}>3 Cidades</Text>
            <Text style={styles.infoDesc}>Aulas em Toritama, Santa Cruz e Vertentes</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>⏱️</Text>
          <View style={styles.infoText}>
            <Text style={styles.infoTitle}>Aulas Regulares</Text>
            <Text style={styles.infoDesc}>Segunda a domingo às 10h</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>👥</Text>
          <View style={styles.infoText}>
            <Text style={styles.infoTitle}>Turmas Pequenas</Text>
            <Text style={styles.infoDesc}>Máximo 8 alunos por turma</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          📞 Contato: (81) 99999-9999{'\n'}
          📧 contato@abcaquatico.com
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  contentContainer: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingVertical: spacing.xl,
  },
  headerContainer: {
    alignItems: 'center',
    paddingVertical: spacing['2xl'],
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    ...shadows.lg,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  logoEmoji: {
    fontSize: 60,
    marginBottom: spacing.md,
  },
  logoText: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes['2xl'],
    fontWeight: fonts.weights.bold,
    color: colors.text.white,
    letterSpacing: 2,
  },
  mainTitle: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes['3xl'],
    fontWeight: fonts.weights.bold,
    color: colors.text.white,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.lg,
    color: colors.secondary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  tagline: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.secondary,
    textAlign: 'center',
    opacity: 0.9,
  },
  optionsContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  alunoCard: {
    backgroundColor: colors.primary,
  },
  professorCard: {
    backgroundColor: colors.secondary,
  },
  matriculaCard: {
    backgroundColor: colors.accent,
  },
  cardIcon: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.lg,
  },
  iconText: {
    fontSize: fonts.sizes.xl,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.text.white,
    marginBottom: spacing.xs,
  },
  cardDescription: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.sm,
    color: colors.text.white,
    opacity: 0.9,
  },
  cardArrow: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.xl,
    color: colors.text.white,
    marginLeft: spacing.md,
  },
  infoContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    ...shadows.sm,
  },
  infoIcon: {
    fontSize: fonts.sizes.xl,
    marginRight: spacing.md,
  },
  infoText: {
    flex: 1,
  },
  infoTitle: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.base,
    fontWeight: fonts.weights.bold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  infoDesc: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.sm,
    color: colors.text.secondary,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  footerText: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.sm,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});