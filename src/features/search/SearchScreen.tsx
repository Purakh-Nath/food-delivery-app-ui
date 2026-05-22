import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { EmptyState } from "../../components/ui/EmptyState";
import { RestaurantCard } from "../../components/ui/RestaurantCard";
import { ScreenContainer } from "../../components/ui/ScreenContainer";
import { SearchBar } from "../../components/ui/SearchBar";
import { MOCK_RESTAURANTS, Restaurant } from "../../constants/mockData";
import { Colors, FontSize, Spacing } from "../../theme";

const TRENDING_SEARCHES = [
  "Pizza",
  "Burgers",
  "Sushi",
  "Healthy",
  "Fast food",
  "Asian",
];

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSize.xl,
    fontWeight: "700" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  trendingSection: {
    marginBottom: Spacing.xl,
  },
  trendingTitle: {
    fontSize: FontSize.base,
    fontWeight: "600" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  trendingChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  chip: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: 20,
    backgroundColor: Colors.primarySurface,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: FontSize.sm,
    color: Colors.primary,
    fontWeight: "600" as any,
  },
  resultsSection: {
    marginTop: Spacing.lg,
  },
  resultsTitle: {
    fontSize: FontSize.base,
    fontWeight: "600" as any,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  resultsList: {
    gap: Spacing.md,
  },
});

export const SearchScreen: React.FC = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length > 0) {
      setHasSearched(true);
    }
  };

  const handleTrendingPress = (trend: string) => {
    setSearchQuery(trend);
    setHasSearched(true);
  };

  const filteredRestaurants =
    searchQuery.length > 0
      ? MOCK_RESTAURANTS.filter(
          (r) =>
            r.restaurantName
              .toLowerCase()
              .includes(searchQuery.toLowerCase()) ||
            r.cuisine.toLowerCase().includes(searchQuery.toLowerCase()),
        )
      : [];

  const handleRestaurantPress = (restaurant: Restaurant) => {
    (navigation as any).navigate("Home", {
      screen: "RestaurantDetail",
      params: {
        restaurantId: restaurant.restaurantId,
        restaurantName: restaurant.restaurantName,
        deliveryTime: restaurant.deliveryTime,
        rating: restaurant.rating,
        deliveryPrice: restaurant.deliveryPrice,
        cuisine: restaurant.cuisine,
        imageUrl: restaurant.imageUrl,
      },
    });
  };

  return (
    <ScreenContainer variant="scroll" safeArea padding>
      <View style={styles.header}>
        <SearchBar
          placeholder="Search restaurants, food..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>

      {!hasSearched ? (
        <View style={styles.trendingSection}>
          <Text style={styles.trendingTitle}>Trending Searches</Text>
          <View style={styles.trendingChips}>
            {TRENDING_SEARCHES.map((trend) => (
              <Pressable
                key={trend}
                style={styles.chip}
                onPress={() => handleTrendingPress(trend)}
              >
                <Text style={styles.chipText}>{trend}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : filteredRestaurants.length > 0 ? (
        <View style={styles.resultsSection}>
          <Text style={styles.resultsTitle}>
            Results for "{searchQuery}" ({filteredRestaurants.length})
          </Text>
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onPress={() => handleRestaurantPress(restaurant)}
            />
          ))}
        </View>
      ) : (
        <EmptyState
          icon="search"
          title="No results found"
          description={`We couldn't find any restaurants matching "${searchQuery}"`}
        />
      )}
    </ScreenContainer>
  );
};
