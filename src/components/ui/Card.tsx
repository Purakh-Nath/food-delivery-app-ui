import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { Colors, Radius, Shadows, Spacing } from "../../theme";

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: "elevated" | "flat" | "outlined";
  padding?: boolean;
  onPress?: () => void;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    overflow: "hidden",
  },
  elevated: {
    backgroundColor: Colors.surface,
    ...Shadows.lg,
  },
  flat: {
    backgroundColor: Colors.surface,
  },
  outlined: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  padding: {
    padding: Spacing.lg,
  },
});

export const Card: React.FC<CardProps> = ({
  children,
  style,
  variant = "elevated",
  padding = true,
  onPress,
}) => {
  const variantStyle = {
    elevated: styles.elevated,
    flat: styles.flat,
    outlined: styles.outlined,
  }[variant];

  return (
    <View style={[styles.card, variantStyle, padding && styles.padding, style]}>
      {children}
    </View>
  );
};
