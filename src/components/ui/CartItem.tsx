import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { CartItem as CartItemType } from "../../context/CartContext";
import { Colors, FontSize, Radius, Shadows, Spacing } from "../../theme";

interface CartItemProps {
  item: CartItemType;
  onIncrease: (itemId: string) => void;
  onDecrease: (itemId: string) => void;
  onRemove: (itemId: string) => void;
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    marginBottom: Spacing.lg,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    overflow: "hidden",
    ...Shadows.sm,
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
  },
  restaurant: {
    fontSize: FontSize.xs,
    color: Colors.textTertiary,
    marginTop: Spacing.xs,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  priceContainer: {
    alignItems: "flex-start",
  },
  price: {
    fontSize: FontSize.base,
    fontWeight: "700" as any,
    color: Colors.primary,
  },
  controlsContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surfaceAlt,
    borderRadius: Radius.md,
  },
  button: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityText: {
    fontSize: FontSize.sm,
    fontWeight: "600" as any,
    color: Colors.textPrimary,
    marginHorizontal: Spacing.sm,
    minWidth: 20,
    textAlign: "center",
  },
  removeButton: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
  },
});

export const CartItem: React.FC<CartItemProps> = ({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        {item.imageUrl && (
          <Image source={{ uri: item.imageUrl }} style={styles.image} />
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.restaurant}>{item.restaurantName}</Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>
              Rs. {(item.price * item.quantity).toFixed(2)}
            </Text>
          </View>

          <View style={styles.controlsContainer}>
            <Pressable
              style={styles.button}
              onPress={() => onDecrease(item.id)}
            >
              <Ionicons name="remove" size={18} color={Colors.textPrimary} />
            </Pressable>
            <Text style={styles.quantityText}>{item.quantity}</Text>
            <Pressable
              style={styles.button}
              onPress={() => onIncrease(item.id)}
            >
              <Ionicons name="add" size={18} color={Colors.textPrimary} />
            </Pressable>
          </View>
        </View>
      </View>

      <Pressable style={styles.removeButton} onPress={() => onRemove(item.id)}>
        <Ionicons name="close-circle" size={24} color={Colors.danger} />
      </Pressable>
    </View>
  );
};

