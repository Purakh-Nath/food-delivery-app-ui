import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { MenuItem } from "../../constants/mockData";
import { Colors, FontSize, Radius, Shadows, Spacing } from "../../theme";

interface MenuItemCardProps {
  item: MenuItem;
  onPress: () => void;
  onAddPress?: () => void;
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.md,
    borderRadius: Radius.md,
    overflow: "hidden",
    backgroundColor: Colors.surface,
    ...Shadows.sm,
    flexDirection: "row",
  },
  imageContainer: {
    width: 100,
    height: 100,
    backgroundColor: Colors.border,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  content: {
    flex: 1,
    padding: Spacing.md,
    justifyContent: "space-between",
  },
  header: {
    marginBottom: Spacing.sm,
  },
  name: {
    fontSize: FontSize.base,
    fontWeight: "600" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  description: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  tags: {
    flexDirection: "row",
    marginBottom: Spacing.sm,
  },
  tag: {
    backgroundColor: Colors.primarySurface,
    paddingVertical: Spacing.xs / 2,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.sm,
    marginRight: Spacing.xs,
  },
  tagText: {
    fontSize: FontSize.xs,
    color: Colors.primary,
    fontWeight: "500" as any,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: FontSize.lg,
    fontWeight: "700" as any,
    color: Colors.primary,
  },
  button: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  vegetarian: {
    fontSize: FontSize.xs,
    color: Colors.secondary,
  },
});

export const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  onPress,
  onAddPress,
}) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.imageUrl }} style={styles.image} />
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{item.name}</Text>
          {item.isVegetarian && (
            <Text style={styles.vegetarian}>🌱 Vegetarian</Text>
          )}
          <Text numberOfLines={2} style={styles.description}>
            {item.description}
          </Text>
        </View>

        <View style={styles.tags}>
          {item.category && (
            <View style={styles.tag}>
              <Text style={styles.tagText}>{item.category}</Text>
            </View>
          )}
          {item.calories && (
            <View style={styles.tag}>
              <Text style={styles.tagText}>{item.calories} cal</Text>
            </View>
          )}
          {item.preparationTime && (
            <View style={styles.tag}>
              <Text style={styles.tagText}>{item.preparationTime}</Text>
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={styles.price}>Rs. {item.price.toFixed(2)}</Text>
          <Pressable style={styles.button} onPress={onAddPress}>
            <Ionicons name="add" size={20} color={Colors.textInverse} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};

