// ==================== ARQUIVO 5: mobile/src/screens/aluno/AulaDetalhesScreen.js ====================

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  useSafeAreaInsets,
} from 'react-native';
import { colors, fonts, spacing, borderRadius, shadows } from '../../styles/theme';
import { Button, Card, Badge, Alert as AlertComponent } from '../../components';

export default function AulaDetalhesScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const [status, setStatus] = useState('nao_iniciado');
  const [carregando, setCarregando] = useState(false);
  const [tempoRestante, setTempoRestante] = useState(3600);

  const aula = {
    id: '1',
    turma: 'Iniciante',
    professor: 'Carlos',
    hora: '10:00',
    duracao: '1 hora',
    local: 'Piscina Principal',
    dia: 'Sábado',
    data: '12/10/2025',
    localizacao: {
      latitude: -8.123,
      longitude: -34.456,
    },
  };

  useEffect(() => {
    if (status === 'checkin') {
      const interval = setInterval(() => {
        setTempoRestante((prev) => {
          if (prev <= 0) {
            clearInterval(interval);
            return 0;
          }
          if (prev === 300) {
            Alert.alert('Atenção!', 'Faltam 5 minutos para o fim da aula');
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [status]);

  const formatarTempo = (segundos) => {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segs = segundos % 60;
    return `${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')}:${String(segs).padStart(2, '0')}`;
  };

  const handleCheckin = async () => {
    setCarregando(true);
    try {
      setStatus('checkin');
      Alert.alert('Sucesso!', 'Check-in realizado! 👋');
    } finally {
      setCarregando(false);
    }
  };

  const handleCheckout = async () => {
    setCarregando(true);
    try {
      setStatus('checkout');
      Alert.alert('Sucesso!', 'Check-out realizado! Até a próxima aula!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalhes da Aula</Text>
      </View>

      <Card style={styles.aulaCard}>
        <View style={styles.aulaHeader}>
          <Text style={styles.aulaTitulo}>{aula.turma}</Text>
          <Badge
            variant={status === 'checkin' ? 'success' : status === 'checkout' ? 'info' : 'warning'}
            text={
              status === 'nao_iniciado'
                ? 'Não iniciado'
                : status === 'checkin'
                ? 'Em andamento'
                : 'Finalizado'
            }
          />
        </View>

        <Text style={styles.professorNome}>👨‍🏫 Professor: {aula.professor}</Text>
        <Text style={styles.horarioAula}>🕐 {aula.hora} ({aula.duracao})</Text>
        <Text style={styles.localAula}>📍 {aula.local}</Text>
      </Card>

      {status === 'checkin' && (
        <Card style={styles.timerCard}>
          <Text style={styles.timerLabel}>Tempo de aula</Text>
          <Text style={styles.timerValor}>{formatarTempo(tempoRestante)}</Text>
          <Text style={styles.timerSubtexto}>Tempo restante para fazer check-out</Text>
        </Card>
      )}

      <View style={styles.acaoContainer}>
        {status === 'nao_iniciado' && (
          <>
            <Button
              title="📍 Check-in por Localização"
              variant="primary"
              size="lg"
              loading={carregando}
              disabled={carregando}
              onPress={handleCheckin}
              style={styles.botaoPrincipal}
            />
            <Button
              title="📱 Check-in por QR Code"
              variant="secondary"
              size="lg"
              style={styles.botaoSecundario}
            />
          </>
        )}

        {status === 'checkin' && (
          <Button
            title="👋 Fazer Check-out"
            variant="accent"
            size="lg"
            loading={carregando}
            onPress={handleCheckout}
            style={styles.botaoPrincipal}
          />
        )}

        {status === 'checkout' && (
          <AlertComponent
            type="success"
            title="Aula Finalizada!"
            message="Seu check-out foi registrado com sucesso"
            style={styles.alertFinal}
          />
        )}
      </View>

      <Card style={styles.dicasCard}>
        <Text style={styles.dicasTitulo}>💡 Dicas</Text>
        <Text style={styles.dicasTexto}>
          • Certifique-se de estar perto da piscina para fazer check-in{'\n'}
          • O check-in deve ser feito no início da aula{'\n'}
          • Você terá 1 hora para fazer check-out{'\n'}
          • Se não conseguir com QR code, use a localização
        </Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  backButton: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.secondary,
    marginBottom: spacing.md,
  },
  headerTitle: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.xl,
    fontWeight: fonts.weights.bold,
    color: colors.text.white,
  },
  aulaCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  aulaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  aulaTitulo: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.lg,
    fontWeight: fonts.weights.bold,
    color: colors.text.primary,
  },
  professorNome: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.text.secondary,
    marginVertical: spacing.sm,
  },
  horarioAula: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.text.secondary,
    marginVertical: spacing.sm,
  },
  localAula: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.text.secondary,
    marginVertical: spacing.sm,
  },
  timerCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  timerLabel: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.sm,
    color: colors.text.white,
    opacity: 0.8,
  },
  timerValor: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes['3xl'],
    fontWeight: fonts.weights.bold,
    color: colors.text.white,
    marginVertical: spacing.md,
  },
  timerSubtexto: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.sm,
    color: colors.text.white,
    opacity: 0.8,
  },
  acaoContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  botaoPrincipal: {
    marginBottom: spacing.md,
  },
  botaoSecundario: {
    marginBottom: spacing.md,
  },
  alertFinal: {
    marginBottom: spacing.md,
  },
  dicasCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    backgroundColor: colors.status.info,
  },
  dicasTitulo: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.base,
    fontWeight: fonts.weights.bold,
    color: colors.text.white,
    marginBottom: spacing.md,
  },
  dicasTexto: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.sm,
    color: colors.text.white,
    lineHeight: 20,
  },
});