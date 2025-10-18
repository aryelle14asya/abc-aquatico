import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { colors, fonts, spacing, borderRadius, shadows } from '../styles/theme';

export const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
  textStyle,
}) => {
  const variantStyles = {
    primary: { backgroundColor: colors.primary },
    secondary: { backgroundColor: colors.secondary },
    accent: { backgroundColor: colors.accent },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: colors.primary,
    },
    ghost: { backgroundColor: 'transparent' },
  };

  const sizeStyles = {
    sm: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md },
    md: { paddingVertical: spacing.md, paddingHorizontal: spacing.lg },
    lg: { paddingVertical: spacing.lg, paddingHorizontal: spacing.xl },
  };

  const textColorStyles = {
    primary: colors.text.white,
    secondary: colors.text.white,
    accent: colors.text.white,
    outline: colors.primary,
    ghost: colors.primary,
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        variantStyles[variant],
        sizeStyles[size],
        disabled && styles.buttonDisabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={textColorStyles[variant]} size="small" />
      ) : (
        <Text
          style={[
            styles.buttonText,
            { color: textColorStyles[variant] },
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export const Card = ({ children, style, onPress, pressable = false }) => {
  const content = (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );

  if (pressable) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

export const Badge = ({ text, variant = 'primary', size = 'md', style }) => {
  const variantStyles = {
    primary: { backgroundColor: colors.primary },
    secondary: { backgroundColor: colors.secondary },
    success: { backgroundColor: colors.status.success },
    warning: { backgroundColor: colors.status.warning },
    error: { backgroundColor: colors.status.error },
  };

  const sizeStyles = {
    sm: { paddingVertical: 2, paddingHorizontal: spacing.sm },
    md: { paddingVertical: 4, paddingHorizontal: spacing.md },
    lg: { paddingVertical: 6, paddingHorizontal: spacing.lg },
  };

  return (
    <View
      style={[
        styles.badge,
        variantStyles[variant],
        sizeStyles[size],
        style,
      ]}
    >
      <Text style={styles.badgeText}>{text}</Text>
    </View>
  );
};

export const Alert = ({ type = 'info', title, message, onClose, style }) => {
  const typeStyles = {
    info: { backgroundColor: colors.status.info },
    success: { backgroundColor: colors.status.success },
    warning: { backgroundColor: colors.status.warning },
    error: { backgroundColor: colors.status.error },
  };

  return (
    <View style={[styles.alert, typeStyles[type], style]}>
      <View style={styles.alertContent}>
        <View style={styles.alertTexts}>
          {title && <Text style={styles.alertTitle}>{title}</Text>}
          {message && <Text style={styles.alertMessage}>{message}</Text>}
        </View>
        {onClose && (
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.alertClose}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export const EmptyState = ({ icon = '📭', title, message, action, style }) => {
  return (
    <View style={[styles.emptyState, style]}>
      <Text style={styles.emptyStateIcon}>{icon}</Text>
      <Text style={styles.emptyStateTitle}>{title}</Text>
      <Text style={styles.emptyStateMessage}>{message}</Text>
      {action && <View style={styles.emptyStateAction}>{action}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.md,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.base,
    fontWeight: fonts.weights.bold,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  badge: {
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.xs,
    fontWeight: fonts.weights.semibold,
    color: colors.text.white,
  },
  alert: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  alertContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  alertTexts: {
    flex: 1,
  },
  alertTitle: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.base,
    fontWeight: fonts.weights.bold,
    color: colors.text.white,
    marginBottom: spacing.xs,
  },
  alertMessage: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.sm,
    color: colors.text.white,
  },
  alertClose: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.lg,
    color: colors.text.white,
    marginLeft: spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing['4xl'],
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: spacing.lg,
  },
  emptyStateTitle: {
    fontFamily: fonts.family.primary,
    fontSize: fonts.sizes.xl,
    fontWeight: fonts.weights.bold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  emptyStateMessage: {
    fontFamily: fonts.family.secondary,
    fontSize: fonts.sizes.base,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  emptyStateAction: {
    marginTop: spacing.lg,
  },
});