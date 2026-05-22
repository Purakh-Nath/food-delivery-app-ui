import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Restaurant } from "../../constants/mockData";
import { Colors, FontSize, Radius, Shadows, Spacing } from "../../theme";

interface RestaurantCardProps {
  restaurant: Restaurant;
  onPress: () => void;
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.lg,
    borderRadius: Radius.lg,
    overflow: "hidden",
    backgroundColor: Colors.surface,
    ...Shadows.md,
  },
  imageContainer: {
    position: "relative",
    height: 200,
    backgroundColor: Colors.border,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  badge: {
    position: "absolute",
    top: Spacing.md,
    right: Spacing.md,
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.md,
  },
  badgeText: {
    color: Colors.textInverse,
    fontSize: FontSize.xs,
    fontWeight: "600" as any,
  },
  content: {
    padding: Spacing.md,
  },
  header: {
    marginBottom: Spacing.sm,
  },
  name: {
    fontSize: FontSize.lg,
    fontWeight: "700" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  description: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
  },
  info: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  infoText: {
    marginLeft: Spacing.xs,
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  star: {
    marginRight: Spacing.xs,
  },
  rating: {
    fontSize: FontSize.sm,
    fontWeight: "600" as any,
    color: Colors.textPrimary,
  },
  reviewCount: {
    fontSize: FontSize.xs,
    color: Colors.textTertiary,
    marginLeft: Spacing.xs,
  },
  closed: {
    opacity: 0.5,
  },
});

export const RestaurantCard: React.FC<RestaurantCardProps> = ({
  restaurant,
  onPress,
}) => {
  return (
    <Pressable
      style={[styles.card, !restaurant.isOpen && styles.closed]}
      onPress={onPress}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: restaurant.imageUrl }} style={styles.image} />
        {restaurant.promo && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{restaurant.promo}</Text>
          </View>
        )}
        {!restaurant.isOpen && (
          <View
            style={[styles.badge, { backgroundColor: Colors.textTertiary }]}
          >
            <Text style={styles.badgeText}>Closed</Text>
          </View>
        )}
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{restaurant.restaurantName}</Text>
          <Text style={styles.description}>{restaurant.cuisine}</Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.ratingContainer}>
            <Ionicons
              name="star"
              size={16}
              color={Colors.star}
              style={styles.star}
            />
            <Text style={styles.rating}>{restaurant.rating}</Text>
            <Text style={styles.reviewCount}>({restaurant.reviewCount})</Text>
          </View>

          <View style={styles.info}>
            <Ionicons
              name="timer-outline"
              size={14}
              color={Colors.textSecondary}
            />
            <Text style={styles.infoText}>{restaurant.deliveryTime}</Text>
          </View>

          <View style={styles.info}>
            <Ionicons
              name="locate-outline"
              size={14}
              color={Colors.textSecondary}
            />
            <Text style={styles.infoText}>{restaurant.distance}</Text>
          </View>

          <View style={styles.info}>
            <Ionicons
              name="pricetag-outline"
              size={14}
              color={Colors.textSecondary}
            />
            <Text style={styles.infoText}>{restaurant.deliveryPrice}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};
