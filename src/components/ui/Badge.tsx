import React from "react";
import { StyleSheet, Text, View, ViewStyle } from "react-native";
import { Colors, FontSize, Radius, Spacing } from "../../theme";

interface BadgeProps {
  text: string | number;
  variant?: "primary" | "secondary" | "success" | "danger" | "warning";
  size?: "small" | "medium";
  style?: ViewStyle;
  dot?: boolean;
}

const styles = StyleSheet.create({
  badge: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: Radius.full,
  },
  small: {
    minWidth: 20,
    height: 20,
    paddingHorizontal: Spacing.xs,
  },
  medium: {
    minWidth: 28,
    height: 28,
    paddingHorizontal: Spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
  },
  variantPrimary: {
    backgroundColor: Colors.primary,
  },
  variantSecondary: {
    backgroundColor: Colors.secondary,
  },
  variantSuccess: {
    backgroundColor: Colors.success,
  },
  variantDanger: {
    backgroundColor: Colors.danger,
  },
  variantWarning: {
    backgroundColor: Colors.warning,
  },
  text: {
    fontSize: FontSize.xs,
    fontWeight: "700" as any,
    color: Colors.textInverse,
  },
});

export const Badge: React.FC<BadgeProps> = ({
  text,
  variant = "primary",
  size = "small",
  style,
  dot = false,
}) => {
  const variantStyle = {
    primary: styles.variantPrimary,
    secondary: styles.variantSecondary,
    success: styles.variantSuccess,
    danger: styles.variantDanger,
    warning: styles.variantWarning,
  }[variant];

  const sizeStyle = {
    small: styles.small,
    medium: styles.medium,
  }[size];

  if (dot) {
    return <View style={[styles.badge, styles.dot, variantStyle, style]} />;
  }

  return (
    <View style={[styles.badge, sizeStyle, variantStyle, style]}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};
