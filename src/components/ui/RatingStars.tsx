import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Colors, FontSize, Spacing } from "../../theme";

interface RatingStarsProps {
  rating: number;
  count?: number;
  size?: number;
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  starsContainer: {
    flexDirection: "row",
    marginRight: Spacing.sm,
  },
  ratingText: {
    fontSize: FontSize.sm,
    fontWeight: "600" as any,
    color: Colors.textPrimary,
    marginRight: Spacing.xs,
  },
  countText: {
    fontSize: FontSize.xs,
    color: Colors.textTertiary,
  },
});

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  count,
  size = 16,
  interactive = false,
  onRatingChange,
}) => {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  const handlePress = (value: number) => {
    if (interactive && onRatingChange) {
      onRatingChange(value);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.starsContainer}>
        {stars.map((star) => (
          <Pressable
            key={star}
            onPress={() => handlePress(star)}
            disabled={!interactive}
          >
            <Ionicons
              name={star <= Math.round(rating) ? "star" : "star-outline"}
              size={size}
              color={
                star <= Math.round(rating) ? Colors.star : Colors.textTertiary
              }
            />
          </Pressable>
        ))}
      </View>
      <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
      {count !== undefined && <Text style={styles.countText}>({count})</Text>}
    </View>
  );
};
