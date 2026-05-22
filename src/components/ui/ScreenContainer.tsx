import React from "react";
import {
    ScrollView,
    ScrollViewProps,
    StyleSheet,
    View,
    ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Spacing } from "../../theme";

interface ScreenContainerProps extends ScrollViewProps {
  variant?: "scroll" | "view";
  children: React.ReactNode;
  style?: ViewStyle;
  contentContainerStyle?: ViewStyle;
  safeArea?: boolean;
  padding?: boolean;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  padding: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  view: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  variant = "scroll",
  children,
  style,
  contentContainerStyle,
  safeArea = true,
  padding = true,
  ...props
}) => {
  const containerContent = (
    <>
      {variant === "scroll" ? (
        <ScrollView
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContainer,
            padding && styles.padding,
            contentContainerStyle,
          ]}
          {...(props as ScrollViewProps)}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.view, padding && styles.padding, style]}>
          {children}
        </View>
      )}
    </>
  );

  if (safeArea) {
    return (
      <SafeAreaView style={[styles.safeArea, style]} edges={["top", "bottom"]}>
        {containerContent}
      </SafeAreaView>
    );
  }

  return containerContent;
};
