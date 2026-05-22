import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";
import { RestaurantCard } from "../../components/ui/RestaurantCard";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { SearchBar } from "../../components/ui/SearchBar";
import { CATEGORIES } from "../../constants";
import { MOCK_RESTAURANTS, Restaurant } from "../../constants/mockData";
import { HomeStackParamList } from "../../navigation/types/navigation.types";
import { Colors, FontSize, Radius, Spacing } from "../../theme";

type NavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  "HomeScreen"
>;

const styles = StyleSheet.create({
  header: {
    paddingBottom: Spacing.lg,
  },
  greeting: {
    fontSize: FontSize.base,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: FontSize["3xl"],
    fontWeight: "700" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  categoriesSection: {
    marginBottom: Spacing.xl,
  },
  categoriesTitle: {
    fontSize: FontSize.lg,
    fontWeight: "700" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  categoryChip: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.full,
    marginRight: Spacing.sm,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  categoryChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryChipText: {
    fontSize: FontSize.sm,
    fontWeight: "600" as any,
    color: Colors.textPrimary,
  },
  categoryChipTextActive: {
    color: Colors.textInverse,
  },
  restaurantsSection: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: "700" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  restaurantsList: {
    gap: Spacing.md,
  },
});

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRestaurants =
    selectedCategory === "all"
      ? MOCK_RESTAURANTS
      : MOCK_RESTAURANTS.filter((r) => r.categories.includes(selectedCategory));

  const handleRestaurantPress = (restaurant: Restaurant) => {
    navigation.navigate("RestaurantDetail", {
      restaurantId: restaurant.restaurantId,
      restaurantName: restaurant.restaurantName,
      deliveryTime: restaurant.deliveryTime,
      rating: restaurant.rating,
      deliveryPrice: restaurant.deliveryPrice,
      cuisine: restaurant.cuisine,
      imageUrl: restaurant.imageUrl,
    });
  };

  const handleSearchPress = () => {
    navigation.navigate("HomeScreen" as any);
  };

  return (
    <ScreenContainer variant="scroll" safeArea padding>
      <View style={styles.header}>
        <Text style={styles.greeting}>Good morning</Text>
        <Text style={styles.title}>What's your order?</Text>
        <SearchBar
          placeholder="Search restaurants..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          onPress={handleSearchPress}
        />
      </View>

      <View style={styles.categoriesSection}>
        <Text style={styles.categoriesTitle}>Browse by</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CATEGORIES.map((category) => (
            <Pressable
              key={category.id}
              style={[
                styles.categoryChip,
                selectedCategory === category.id && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  selectedCategory === category.id &&
                    styles.categoryChipTextActive,
                ]}
              >
                {category.emoji} {category.name}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.restaurantsSection}>
        <Text style={styles.sectionTitle}>
          {selectedCategory === "all"
            ? "Featured"
            : CATEGORIES.find((c) => c.id === selectedCategory)?.name}
        </Text>
        {filteredRestaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
            onPress={() => handleRestaurantPress(restaurant)}
          />
        ))}
      </View>
    </ScreenContainer>
  );
};
