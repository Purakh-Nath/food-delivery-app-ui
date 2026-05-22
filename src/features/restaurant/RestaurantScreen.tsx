import { Ionicons } from "@expo/vector-icons";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import React from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";
import { Button } from "../../components/ui/Button";
import { MenuItemCard } from "../../components/ui/MenuItemCard";
import { RatingStars } from "../../components/ui/RatingStars";
import { MOCK_MENU_ITEMS, MOCK_RESTAURANTS } from "../../constants/mockData";
import { useCart } from "../../context/CartContext";
import { HomeStackParamList } from "../../navigation/types/navigation.types";
import { Colors, FontSize, Radius, Shadows, Spacing } from "../../theme";

type RestaurantRouteProp = RouteProp<HomeStackParamList, "RestaurantDetail">;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  heroImage: {
    width: "100%",
    height: 240,
    backgroundColor: Colors.border,
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 10,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    justifyContent: "center",
    alignItems: "center",
    ...Shadows.md,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
  },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadows.sm,
  },
  restaurantName: {
    fontSize: FontSize["2xl"],
    fontWeight: "700" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  cuisineType: {
    fontSize: FontSize.base,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  description: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: Spacing.lg,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  stat: {
    alignItems: "center",
  },
  statLabel: {
    fontSize: FontSize.xs,
    color: Colors.textTertiary,
    marginTop: Spacing.xs,
  },
  categoriesSection: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: "700" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  menuItemsList: {
    gap: Spacing.md,
  },
  footerButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});

export const RestaurantScreen: React.FC = () => {
  const route = useRoute<RestaurantRouteProp>();
  const navigation = useNavigation();
  const { addItem, totalItems, totalPrice } = useCart();

  const {
    restaurantId,
    restaurantName,
    rating,
    deliveryTime,
    deliveryPrice,
    cuisine,
    imageUrl,
  } = route.params;

  const restaurant = MOCK_RESTAURANTS.find(
    (r) => r.restaurantId === restaurantId,
  );
  const menuItems = MOCK_MENU_ITEMS[restaurantId] || [];

  const handleAddItem = (itemId: string) => {
    const item = menuItems.find((m) => m.id === itemId);
    if (item) {
      addItem({
        id: item.id,
        name: item.name,
        price: item.price,
        imageUrl: item.imageUrl,
        restaurantId,
        restaurantName,
      });
    }
  };

  const handleNavigateToCart = () => {
    (navigation as any).navigate("Cart");
  };

  return (
    <View style={styles.container}>
      <ScrollView scrollEventThrottle={16} showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        {imageUrl && (
          <Image source={{ uri: imageUrl }} style={styles.heroImage} />
        )}

        <View style={styles.content}>
          {/* Restaurant Info Card */}
          <View style={styles.infoCard}>
            <Text style={styles.restaurantName}>{restaurantName}</Text>
            <Text style={styles.cuisineType}>{cuisine}</Text>
            <Text style={styles.description}>{restaurant?.description}</Text>

            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <RatingStars rating={rating} />
              </View>
              <View style={styles.stat}>
                <Ionicons
                  name="timer-outline"
                  size={20}
                  color={Colors.primary}
                />
                <Text style={styles.statLabel}>{deliveryTime}</Text>
              </View>
              <View style={styles.stat}>
                <Ionicons
                  name="pricetag-outline"
                  size={20}
                  color={Colors.primary}
                />
                <Text style={styles.statLabel}>
                  {deliveryPrice === "Free" ? "Free" : deliveryPrice}
                </Text>
              </View>
            </View>
          </View>

          {/* Menu Items Section */}
          <View style={styles.categoriesSection}>
            <Text style={styles.sectionTitle}>Popular Items</Text>
            <View style={styles.menuItemsList}>
              {menuItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onPress={() =>
                    (navigation as any).navigate("ItemDetail", {
                      itemId: item.id,
                      itemName: item.name,
                      restaurantId,
                    })
                  }
                  onAddPress={() => handleAddItem(item.id)}
                />
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Footer Button */}
      {totalItems > 0 && (
        <View style={styles.footerButton}>
          <Button
            title={`View Cart (${totalItems}) - Rs. ${totalPrice.toFixed(2)}`}
            onPress={handleNavigateToCart}
          />
        </View>
      )}
    </View>
  );
};

