import React from "react";
import { ActivityIndicator, StyleSheet, View, ViewStyle } from "react-native";
import { Colors } from "../../theme";

interface LoadingSpinnerProps {
  size?: "small" | "large";
  color?: string;
  style?: ViewStyle;
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  small: {
    height: 40,
  },
  large: {
    flex: 1,
  },
});

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = "large",
  color = Colors.primary,
  style,
}) => {
  const sizeStyle = size === "small" ? styles.small : styles.large;

  return (
    <View style={[styles.container, sizeStyle, style]}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};
