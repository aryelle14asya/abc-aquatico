import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { colors, fonts, spacing, borderRadius, shadows } from '../../styles/theme';
import { Button } from '../../components';

export default function LoginScreen({ navigation, route }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const { fazerLogin, tipo } = route.params;

  const handleLogin = async () => {
    if (!email || !senha) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    setCarregando(true);
    try {
      await fazerLogin(email, senha);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backBtnText}>← Voltar</Text>
          </TouchableOpacity>

          <Image
            source={require('../../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.headerTitle}>ABC Aquático</Text>
          <Text style={styles.headerSubtitle}>
            Login {tipo === 'professor' ? 'Professor' : 'Aluno'}
          </Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.sectionTitle}>Fazer Login</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="seu@email.com"
              placeholderTextColor={colors.text.light}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              editable={!carregando}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Senha</Text>
            <View style={styles.senhaContainer}>
              <TextInput
                style={styles.senhaInput}
                placeholder="Digite sua senha"
                placeholderTextColor={colors.text.light}
                value={senha}
                onChangeText={setSenha}
                secureTextEntry={!mostrarSenha}
                editable={!carregando}
              />
              <TouchableOpacity
                style={styles.mostrarSenhaBtn}
                onPress={() => setMostrarSenha(!mostrarSenha)}
              >
                <Text style={styles.mostrarSenhaIcon}>
                  {mostrarSenha ? '👁️' : '👁️‍🗨️'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <Button
            title="Entrar"
            variant="accent"
            size="lg"
            loading={carregando}
            disabled={carregando}
            onPress={handleLogin}
            style={styles.botaoLogin}
          />

          <View style={styles.divider} />

          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>Não tem conta? </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Matricula')}
              disabled={carregando}
            >
              <Text style={styles.linkMatricula}>Fazer Matrícula</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  header: {
    backgroundColor: colors.primary,
    paddingTop: spacing['2xl'],
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['2xl'],
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: spacing.lg,
    ...shadows.lg,
  },
  backBtn: {
    marginBottom: spacing.md,
  },
  backBtnText: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.secondary,
  },
  logo: {
    width: 120,
    height: 80,
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  headerTitle: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes['2xl'],
    fontWeight: fonts.weights.bold,
    color: colors.text.white,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.sm,
    color: colors.secondary,
    textAlign: 'center',
    letterSpacing: 1,
  },
  formContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  sectionTitle: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.xl,
    fontWeight: fonts.weights.bold,
    color: colors.text.primary,
    marginBottom: spacing.xl,
  },
  inputGroup: {
    marginBottom: spacing.lg,
  },
  label: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.sm,
    fontWeight: fonts.weights.semibold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  input: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderWidth: 2,
    borderColor: colors.secondary,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.surface,
    color: colors.text.primary,
    ...shadows.sm,
  },
  senhaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.secondary,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.surface,
    paddingRight: spacing.md,
    ...shadows.sm,
  },
  senhaInput: {
    flex: 1,
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    color: colors.text.primary,
  },
  mostrarSenhaBtn: {
    padding: spacing.md,
  },
  mostrarSenhaIcon: {
    fontSize: fonts.sizes.lg,
  },
  botaoLogin: {
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xl,
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.text.secondary,
  },
  linkMatricula: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.base,
    fontWeight: fonts.weights.bold,
    color: colors.secondary,
    textDecorationLine: 'underline',
  },
});