
// ==================== ARQUIVO 6: mobile/src/screens/professor/HomeScreen.js ====================

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '../../styles/theme';

export default function ProfessorHomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Área do Professor</Text>
      <Text style={styles.subtitulo}>Em desenvolvimento...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.backgroundLight,
  },
  titulo: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.xl,
    color: colors.primary,
  },
  subtitulo: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.text.secondary,
  },
});