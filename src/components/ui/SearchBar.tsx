import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    Pressable,
    StyleSheet,
    TextInput,
    ViewStyle
} from "react-native";
import { Colors, FontSize, Radius, Spacing } from "../../theme";

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onPress?: () => void;
  editable?: boolean;
  style?: ViewStyle;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  icon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: FontSize.base,
    color: Colors.textPrimary,
    paddingVertical: Spacing.sm,
  },
  clearButton: {
    padding: Spacing.xs,
  },
});

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search restaurants, food...",
  value,
  onChangeText,
  onPress,
  editable = true,
  style,
}) => {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, style]}
      disabled={!onPress}
    >
      <Ionicons
        name="search"
        size={20}
        color={Colors.textSecondary}
        style={styles.icon}
      />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={Colors.textTertiary}
        value={value}
        onChangeText={onChangeText}
        editable={editable}
      />
      {value && !onPress && (
        <Pressable style={styles.clearButton} onPress={() => onChangeText("")}>
          <Ionicons name="close-circle" size={18} color={Colors.textTertiary} />
        </Pressable>
      )}
    </Pressable>
  );
};
