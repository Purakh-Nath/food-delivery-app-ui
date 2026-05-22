import React from "react";
import {
    ActivityIndicator,
    Pressable,
    PressableProps,
    StyleSheet,
    Text,
    TextStyle,
    ViewStyle,
} from "react-native";
import { Colors, FontSize, FontWeight, Radius, Spacing } from "../../theme";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "tertiary"
  | "ghost";
export type ButtonSize = "small" | "medium" | "large";

interface ButtonProps extends Omit<PressableProps, "style"> {
  title?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  onPress: () => void;
}

const styles = StyleSheet.create({
  base: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    borderRadius: Radius.md,
  },

  variantPrimary: {
    backgroundColor: Colors.primary,
  },
  variantSecondary: {
    backgroundColor: Colors.secondary,
  },
  variantTertiary: {
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  variantDanger: {
    backgroundColor: Colors.danger,
  },
  variantGhost: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },

  sizeSmall: {
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    minHeight: 36,
  },
  sizeMedium: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    minHeight: 48,
  },
  sizeLarge: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    minHeight: 56,
  },
  fullWidth: {
    width: "100%",
  },

  textPrimary: {
    color: Colors.textInverse,
    fontWeight: FontWeight.semiBold as any,
    fontSize: FontSize.md,
  },
  textSecondary: {
    color: Colors.textInverse,
    fontWeight: FontWeight.semiBold as any,
    fontSize: FontSize.md,
  },
  textTertiary: {
    color: Colors.textPrimary,
    fontWeight: FontWeight.semiBold as any,
    fontSize: FontSize.md,
  },
  textDanger: {
    color: Colors.textInverse,
    fontWeight: FontWeight.semiBold as any,
    fontSize: FontSize.md,
  },
  textGhost: {
    color: Colors.primary,
    fontWeight: FontWeight.semiBold as any,
    fontSize: FontSize.md,
  },
  disabled: {
    opacity: 0.5,
  },
});

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = "primary",
  size = "medium",
  fullWidth = true,
  isLoading = false,
  disabled = false,
  icon,
  children,
  style,
  textStyle,
  onPress,
  ...rest
}) => {
  const isInteractive = !disabled && !isLoading;
  const [isPressed, setIsPressed] = React.useState(false);

  const getTextStyle = () => {
    switch (variant) {
      case "primary":
        return styles.textPrimary;
      case "secondary":
        return styles.textSecondary;
      case "danger":
        return styles.textDanger;
      case "tertiary":
        return styles.textTertiary;
      case "ghost":
        return styles.textGhost;
    }
  };

  const getVariantStyle = () => {
    switch (variant) {
      case "primary":
        return [styles.variantPrimary, isPressed && { opacity: 0.9 }];
      case "secondary":
        return [styles.variantSecondary, isPressed && { opacity: 0.9 }];
      case "tertiary":
        return [
          styles.variantTertiary,
          isPressed && { backgroundColor: Colors.surfaceAlt },
        ];
      case "danger":
        return [styles.variantDanger, isPressed && { opacity: 0.9 }];
      case "ghost":
        return [
          styles.variantGhost,
          isPressed && { backgroundColor: Colors.primarySurface },
        ];
    }
  };

  const getSizeStyle = () => {
    switch (size) {
      case "small":
        return styles.sizeSmall;
      case "medium":
        return styles.sizeMedium;
      case "large":
        return styles.sizeLarge;
    }
  };

  const displayText = title || children;

  return (
    <Pressable
      {...rest}
      disabled={!isInteractive}
      onPress={onPress}
      onPressIn={() => isInteractive && setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      style={[
        styles.base,
        getVariantStyle(),
        getSizeStyle(),
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon && <>{icon}</>}
      {displayText && (
        <Text
          style={[
            getTextStyle(),
            icon ? { marginLeft: Spacing.sm } : undefined,
            textStyle,
          ]}
          numberOfLines={1}
        >
          {displayText}
        </Text>
      )}
      {isLoading && (
        <ActivityIndicator
          color={Colors.textInverse}
          style={{ marginLeft: Spacing.sm }}
        />
      )}
    </Pressable>
  );
};
